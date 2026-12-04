import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  increment,
  writeBatch,
} from 'firebase/firestore';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, db, isFirebaseConfigured } from './config';
import {
  UB_ESTABLISHMENTS_DATA,
  UB_DEPARTMENTS_DATA,
  UB_PROGRAMMES_DATA,
  UB_GUIDES_DATA,
  UB_ANNOUNCEMENTS_DATA,
  UB_IMPORTANT_DATES_DATA,
  UB_FAQS_DATA,
} from '../data/ubSeedContent';

// Helper to produce Axios-compatible error messages
const apiError = (message, status = 400) => {
  const err = new Error(message);
  err.response = { status, data: { message } };
  return err;
};

const slugify = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');

// Resize an image File to a compact base64 Data URL so it stores cleanly in Firestore
// without requiring paid Firebase Cloud Storage (Blaze plan).
const fileToCompactDataUrl = (file, maxSize = 220) =>
  new Promise((resolve) => {
    if (!(file instanceof File)) {
      resolve(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else if (height > maxSize) {
          width = Math.round((width * maxSize) / height);
          height = maxSize;
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.72));
      };
      img.onerror = () => resolve(null);
      img.src = e.target.result;
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });

// Map establishment / department / programme IDs safely (handles number or string IDs)
const sameId = (a, b) => a !== undefined && b !== undefined && a !== null && b !== null && String(a) === String(b);

const mapFirebaseAuthError = (err) => {
  const code = err?.code || '';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Invalid email/matricule or password.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists.';
  }
  if (code === 'auth/weak-password') {
    return 'Password should be at least 6 characters.';
  }
  if (code === 'auth/invalid-email') {
    return 'Please enter a valid email address.';
  }
  return err?.message || 'Authentication failed.';
};

// ---------------- AUTH & USER PROFILES ----------------

export const getUserProfile = async (uid) => {
  if (!isFirebaseConfigured || !db || !uid) return null;
  const snap = await getDoc(doc(db, 'users', uid));
  if (!snap.exists()) return null;
  const data = snap.data();

  // Enrich profile references with establishment / department / programme details
  const estId = data.profile?.establishmentId;
  const deptId = data.profile?.departmentId;
  const progId = data.profile?.programmeId;

  const establishment = estId
    ? UB_ESTABLISHMENTS_DATA.find((e) => sameId(e.id, estId)) || data.profile?.establishment || null
    : null;
  const department = deptId
    ? UB_DEPARTMENTS_DATA.find((d) => sameId(d.id, deptId)) || data.profile?.department || null
    : null;
  const programme = progId
    ? UB_PROGRAMMES_DATA.find((p) => sameId(p.id, progId)) || data.profile?.programme || null
    : null;

  return {
    id: uid,
    ...data,
    profile: {
      ...(data.profile || {}),
      establishment,
      department,
      programme,
    },
  };
};

export const loginUser = async (identifier, password) => {
  if (!isFirebaseConfigured || !auth || !db) {
    throw apiError('Firebase is not configured yet. Please add your VITE_FIREBASE_* keys.', 503);
  }

  const clean = String(identifier || '').trim();
  if (!clean || !password) {
    throw apiError('Please provide email or matricule, and password.', 400);
  }

  let email = clean.toLowerCase();
  if (!clean.includes('@')) {
    const cleanMatricule = clean.toUpperCase();
    const lookupSnap = await getDoc(doc(db, 'matricule_lookup', cleanMatricule));
    if (!lookupSnap.exists()) {
      throw apiError('No student account found for that matricule.', 401);
    }
    email = lookupSnap.data().email;
  }

  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const token = await cred.user.getIdToken();
    let userProfile = await getUserProfile(cred.user.uid);

    if (!userProfile) {
      userProfile = {
        id: cred.user.uid,
        fullName: cred.user.displayName || email.split('@')[0],
        email,
        matricule: clean.includes('@') ? 'UB-USER' : clean.toUpperCase(),
        role: 'STUDENT',
        profile: { level: 200 },
      };
    }

    return { token, user: userProfile };
  } catch (err) {
    throw apiError(mapFirebaseAuthError(err), 401);
  }
};

export const registerUser = async (rawData) => {
  if (!isFirebaseConfigured || !auth || !db) {
    throw apiError('Firebase is not configured yet. Please add your VITE_FIREBASE_* keys.', 503);
  }

  // Extract from FormData or plain object
  let payload = {};
  let picFile = null;
  if (rawData instanceof FormData) {
    rawData.forEach((value, key) => {
      if (key === 'profilePic' && value instanceof File) {
        picFile = value;
      } else {
        payload[key] = value;
      }
    });
  } else {
    payload = { ...rawData };
  }

  const {
    fullName,
    email,
    matricule,
    password,
    establishmentId,
    departmentId,
    programmeId,
    level = 200,
    phone = '',
  } = payload;

  if (!fullName || !email || !matricule || !password) {
    throw apiError('Please provide full name, email, matricule, and password.', 400);
  }

  const cleanEmail = String(email).trim().toLowerCase();
  const cleanMatricule = String(matricule).trim().toUpperCase();

  // Ensure matricule is unique
  const existingMat = await getDoc(doc(db, 'matricule_lookup', cleanMatricule));
  if (existingMat.exists()) {
    throw apiError('A student with this matricule already exists.', 400);
  }

  try {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
    const uid = cred.user.uid;
    const token = await cred.user.getIdToken();
    const profilePic = picFile ? await fileToCompactDataUrl(picFile) : null;

    const userDoc = {
      fullName: String(fullName).trim(),
      email: cleanEmail,
      matricule: cleanMatricule,
      role: 'STUDENT',
      isVerified: true,
      profilePic,
      createdAt: new Date().toISOString(),
      profile: {
        establishmentId: establishmentId ? Number(establishmentId) || establishmentId : null,
        departmentId: departmentId ? Number(departmentId) || departmentId : null,
        programmeId: programmeId ? Number(programmeId) || programmeId : null,
        level: Number(level) || 200,
        phone: String(phone || '').trim() || null,
      },
    };

    await setDoc(doc(db, 'users', uid), userDoc);
    await setDoc(doc(db, 'matricule_lookup', cleanMatricule), {
      email: cleanEmail,
      uid,
    });

    const hydratedUser = await getUserProfile(uid);
    return { token, user: hydratedUser };
  } catch (err) {
    if (err.response) throw err;
    throw apiError(mapFirebaseAuthError(err), 400);
  }
};

export const updateProfileData = async (rawData) => {
  if (!isFirebaseConfigured || !auth?.currentUser || !db) {
    throw apiError('You must be signed in to update your profile.', 401);
  }
  const uid = auth.currentUser.uid;
  const userRef = doc(db, 'users', uid);
  const snap = await getDoc(userRef);
  const current = snap.exists() ? snap.data() : {};

  let payload = {};
  let picFile = null;
  if (rawData instanceof FormData) {
    rawData.forEach((value, key) => {
      if (key === 'profilePic' && value instanceof File) {
        picFile = value;
      } else {
        payload[key] = value;
      }
    });
  } else {
    payload = { ...rawData };
  }

  const updates = {
    'profile.phone': payload.phone !== undefined ? payload.phone : current.profile?.phone || null,
    'profile.level': payload.level !== undefined ? Number(payload.level) || 200 : current.profile?.level || 200,
    updatedAt: new Date().toISOString(),
  };

  if (payload.fullName) {
    updates.fullName = String(payload.fullName).trim();
  }
  if (picFile) {
    updates.profilePic = await fileToCompactDataUrl(picFile);
  }

  await updateDoc(userRef, updates);
  const updatedUser = await getUserProfile(uid);
  return { user: updatedUser };
};

export const logoutUser = async () => {
  if (auth) {
    await signOut(auth);
  }
};

// ---------------- PUBLIC DATA FETCHING WITH FALLBACK ----------------

const fetchCollectionOrFallback = async (colName, fallbackList, orderField = null) => {
  if (!isFirebaseConfigured || !db) {
    return fallbackList;
  }
  try {
    const colRef = collection(db, colName);
    const q = orderField ? query(colRef, orderBy(orderField)) : colRef;
    const snap = await getDocs(q);
    if (snap.empty) {
      return fallbackList;
    }
    return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (err) {
    console.warn(`Firestore read fallback for "${colName}":`, err.message);
    return fallbackList;
  }
};

export const fetchEstablishments = async () => {
  const list = await fetchCollectionOrFallback('establishments', UB_ESTABLISHMENTS_DATA);
  // Keep deterministic order when IDs are numeric
  return [...list].sort((a, b) => (Number(a.id) || 999) - (Number(b.id) || 999));
};

export const fetchDepartments = async (establishmentId = null) => {
  const ests = await fetchEstablishments();
  // Collect departments from establishments if Firestore doesn't have separate docs or read departments directly
  let depts = UB_DEPARTMENTS_DATA;
  if (isFirebaseConfigured && db) {
    try {
      const snap = await getDocs(collection(db, 'departments'));
      if (!snap.empty) {
        depts = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      } else {
        // Derive from establishments in Firestore if present
        const derived = ests.flatMap((est) =>
          (est.departments || []).map((dept) => ({
            ...dept,
            establishmentId: est.id,
            establishment: { id: est.id, name: est.name, shortName: est.shortName, location: est.location },
          }))
        );
        if (derived.length > 0) depts = derived;
      }
    } catch (err) {
      console.warn('Firestore departments fallback:', err.message);
    }
  }

  if (establishmentId) {
    return depts.filter((d) => sameId(d.establishmentId, establishmentId));
  }
  return depts;
};

export const fetchProgrammes = async (departmentId = null) => {
  const progs = await fetchCollectionOrFallback('programmes', UB_PROGRAMMES_DATA);
  if (departmentId) {
    return progs.filter((p) => sameId(p.departmentId, departmentId));
  }
  return progs;
};

export const fetchGuides = async (params = {}) => {
  let guides = await fetchCollectionOrFallback('guides', UB_GUIDES_DATA);

  // Filter published
  if (params.isPublished !== undefined) {
    const pub = String(params.isPublished) === 'true';
    guides = guides.filter((g) => Boolean(g.isPublished ?? true) === pub);
  } else {
    guides = guides.filter((g) => g.isPublished !== false);
  }

  if (params.category) {
    guides = guides.filter((g) => String(g.category).toUpperCase() === String(params.category).toUpperCase());
  }
  if (params.establishmentId) {
    guides = guides.filter((g) => sameId(g.establishmentId, params.establishmentId));
  }
  if (params.departmentId) {
    guides = guides.filter((g) => sameId(g.departmentId, params.departmentId));
  }
  if (params.programmeId) {
    guides = guides.filter((g) => sameId(g.programmeId, params.programmeId));
  }
  if (params.level) {
    guides = guides.filter((g) => sameId(g.level, params.level));
  }
  if (params.q) {
    const term = String(params.q).trim().toLowerCase();
    guides = guides.filter((g) => {
      const inHeader =
        (g.title || '').toLowerCase().includes(term) ||
        (g.summary || '').toLowerCase().includes(term);
      const inSteps = (g.steps || []).some(
        (s) =>
          (s.title || '').toLowerCase().includes(term) ||
          (s.description || '').toLowerCase().includes(term) ||
          (s.locationTip || '').toLowerCase().includes(term)
      );
      return inHeader || inSteps;
    });
  }

  guides.sort((a, b) => (b.views || 0) - (a.views || 0));

  if (params.limit) {
    guides = guides.slice(0, Number(params.limit));
  }

  return guides.map((g) => ({
    ...g,
    _count: {
      steps: g.steps?.length || g._count?.steps || 0,
      requirements: g.requirements?.length || g._count?.requirements || 0,
    },
  }));
};

export const fetchFeaturedGuides = async () => {
  return fetchGuides({ limit: 6 });
};

export const fetchGuideBySlug = async (slugOrId) => {
  const guides = await fetchGuides({});
  const guide = guides.find((g) => g.slug === slugOrId || sameId(g.id, slugOrId));
  if (!guide) {
    throw apiError('Guide not found', 404);
  }

  // Increment view counter in Firestore if doc exists
  if (isFirebaseConfigured && db) {
    try {
      const ref = doc(db, 'guides', String(guide.id));
      const snap = await getDoc(ref);
      if (snap.exists()) {
        updateDoc(ref, { views: increment(1) }).catch(() => {});
      }
    } catch {
      // Ignore view counter errors for read-only guests
    }
  }

  let userProgress = null;
  if (isFirebaseConfigured && db && auth?.currentUser) {
    try {
      const progSnap = await getDoc(
        doc(db, 'users', auth.currentUser.uid, 'progress', String(guide.id))
      );
      if (progSnap.exists()) {
        userProgress = { id: progSnap.id, ...progSnap.data() };
      }
    } catch (err) {
      console.warn('Could not load progress for guide:', err.message);
    }
  }

  return {
    ...guide,
    steps: [...(guide.steps || [])].sort((a, b) => a.stepNumber - b.stepNumber),
    userProgress,
  };
};

export const fetchAnnouncements = async () => {
  const items = await fetchCollectionOrFallback('announcements', UB_ANNOUNCEMENTS_DATA);
  return [...items].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
};

export const fetchImportantDates = async () => {
  const items = await fetchCollectionOrFallback('important_dates', UB_IMPORTANT_DATES_DATA);
  return [...items].sort((a, b) => new Date(a.eventDate || 0) - new Date(b.eventDate || 0));
};

export const fetchFaqs = async () => {
  return fetchCollectionOrFallback('faqs', UB_FAQS_DATA);
};

export const fetchStats = async () => {
  const [ests, depts, progs, guides] = await Promise.all([
    fetchEstablishments(),
    fetchDepartments(),
    fetchProgrammes(),
    fetchGuides(),
  ]);

  let totalStudents = 1250;
  let totalCompletions = 3480;

  if (isFirebaseConfigured && db && auth?.currentUser) {
    try {
      const usersSnap = await getDocs(collection(db, 'users'));
      if (!usersSnap.empty) {
        const studentDocs = usersSnap.docs.filter((d) => d.data().role === 'STUDENT');
        if (studentDocs.length > 0) totalStudents = studentDocs.length;
      }
    } catch {
      // Public non-admin users cannot list users collection under strict rules
    }
  }

  const totalViews = guides.reduce((sum, g) => sum + (Number(g.views) || 0), 0);
  const categoryMap = {};
  guides.forEach((g) => {
    const cat = g.category || 'OTHER';
    categoryMap[cat] = (categoryMap[cat] || 0) + 1;
  });
  const categoriesCount = Object.entries(categoryMap).map(([category, count]) => ({
    category,
    _count: { id: count },
  }));

  return {
    totalStudents,
    totalEstablishments: ests.length,
    totalDepartments: depts.length,
    totalProgrammes: progs.length,
    totalGuides: guides.length,
    totalCompletions,
    totalViews,
    categoriesCount,
  };
};

// ---------------- STUDENT PROGRESS TRACKER ----------------

export const fetchMyGuidesProgress = async () => {
  if (!isFirebaseConfigured || !db || !auth?.currentUser) {
    return [];
  }

  const uid = auth.currentUser.uid;
  const [progSnap, allGuides] = await Promise.all([
    getDocs(collection(db, 'users', uid, 'progress')),
    fetchGuides(),
  ]);

  const list = progSnap.docs
    .map((d) => {
      const data = d.data();
      const guide = allGuides.find((g) => sameId(g.id, data.guideId || d.id));
      if (!guide) return null;
      const totalSteps = guide.steps?.length || 1;
      const currentStep = data.currentStep || 1;
      const isCompleted = Boolean(data.isCompleted);
      const percentage = isCompleted
        ? 100
        : Math.min(100, Math.round(((currentStep - 1) / totalSteps) * 100));

      return {
        id: d.id,
        guideId: guide.id,
        currentStep,
        isCompleted,
        updatedAt: data.updatedAt || new Date().toISOString(),
        guide,
        totalSteps,
        percentage,
      };
    })
    .filter(Boolean);

  return list.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
};

export const startGuideProgress = async (guideId) => {
  if (!isFirebaseConfigured || !db || !auth?.currentUser) {
    throw apiError('Please sign in to track your guide progress.', 401);
  }
  const uid = auth.currentUser.uid;
  const guides = await fetchGuides();
  const guide = guides.find((g) => sameId(g.id, guideId));
  if (!guide) throw apiError('Guide not found', 404);

  const progRef = doc(db, 'users', uid, 'progress', String(guide.id));
  const existing = await getDoc(progRef);
  let data;
  if (existing.exists()) {
    data = existing.data();
  } else {
    data = {
      userId: uid,
      guideId: guide.id,
      currentStep: 1,
      isCompleted: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    await setDoc(progRef, data);
  }

  const totalSteps = guide.steps?.length || 1;
  const percentage = data.isCompleted
    ? 100
    : Math.min(100, Math.round(((data.currentStep - 1) / totalSteps) * 100));

  return {
    message: 'Guide started successfully',
    progress: { id: String(guide.id), ...data, guide, totalSteps, percentage },
  };
};

export const updateGuideProgress = async (guideId, body = {}) => {
  if (!isFirebaseConfigured || !db || !auth?.currentUser) {
    throw apiError('Please sign in to update progress.', 401);
  }
  const uid = auth.currentUser.uid;
  const guides = await fetchGuides();
  const guide = guides.find((g) => sameId(g.id, guideId));
  if (!guide) throw apiError('Guide not found', 404);

  const totalSteps = guide.steps?.length || 1;
  const stepNum = body.currentStep ? Number(body.currentStep) : 1;
  const completed = body.isCompleted !== undefined ? Boolean(body.isCompleted) : stepNum > totalSteps;

  const progRef = doc(db, 'users', uid, 'progress', String(guide.id));
  const data = {
    userId: uid,
    guideId: guide.id,
    currentStep: stepNum,
    isCompleted: completed,
    updatedAt: new Date().toISOString(),
  };

  await setDoc(progRef, data, { merge: true });
  const percentage = completed
    ? 100
    : Math.min(100, Math.round(((stepNum - 1) / totalSteps) * 100));

  return {
    message: 'Progress updated',
    progress: { id: String(guide.id), ...data, guide, totalSteps, percentage },
  };
};

export const resetGuideProgress = async (guideId) => {
  if (!isFirebaseConfigured || !db || !auth?.currentUser) {
    throw apiError('Please sign in first.', 401);
  }
  await deleteDoc(doc(db, 'users', auth.currentUser.uid, 'progress', String(guideId)));
  return { message: 'Progress reset' };
};

// ---------------- ADMIN CRUD & SEEDING ----------------

const requireFirestore = () => {
  if (!isFirebaseConfigured || !db) {
    throw apiError('Firebase is not configured yet.', 503);
  }
};

export const createGuideDoc = async (payload) => {
  requireFirestore();
  const ests = await fetchEstablishments();
  const establishment = payload.establishmentId
    ? ests.find((e) => sameId(e.id, payload.establishmentId)) || null
    : null;

  const slugBase = slugify(payload.title);
  const guideDoc = {
    title: payload.title,
    slug: `${slugBase}-${Date.now().toString().slice(-4)}`,
    category: payload.category || 'OTHER',
    summary: payload.summary || '',
    establishmentId: establishment ? establishment.id : null,
    establishment: establishment
      ? { id: establishment.id, name: establishment.name, shortName: establishment.shortName, location: establishment.location }
      : null,
    level: payload.level ? Number(payload.level) : null,
    isPublished: true,
    views: 0,
    steps: (payload.steps || []).map((s, idx) => ({
      id: `step-${Date.now()}-${idx}`,
      stepNumber: s.stepNumber || idx + 1,
      title: s.title,
      description: s.description || '',
      locationTip: s.locationTip || '',
    })),
    requirements: (payload.requirements || []).map((r, idx) => ({
      id: `req-${Date.now()}-${idx}`,
      name: typeof r === 'string' ? r : r.name,
      isMandatory: typeof r === 'string' ? true : r.isMandatory !== false,
    })),
    createdAt: new Date().toISOString(),
  };

  const created = await addDoc(collection(db, 'guides'), guideDoc);
  return { id: created.id, ...guideDoc };
};

export const deleteGuideDoc = async (id) => {
  requireFirestore();
  await deleteDoc(doc(db, 'guides', String(id)));
  return { message: 'Guide deleted' };
};

export const createEstablishmentDoc = async (payload) => {
  requireFirestore();
  const estDoc = {
    name: payload.name,
    shortName: String(payload.shortName || '').toUpperCase(),
    description: payload.description || '',
    location: payload.location || '',
    departments: [],
    _count: { departments: 0, guides: 0 },
    createdAt: new Date().toISOString(),
  };
  const created = await addDoc(collection(db, 'establishments'), estDoc);
  return { id: created.id, ...estDoc };
};

export const deleteEstablishmentDoc = async (id) => {
  requireFirestore();
  await deleteDoc(doc(db, 'establishments', String(id)));
  return { message: 'Establishment deleted' };
};

export const createAnnouncementDoc = async (payload) => {
  requireFirestore();
  const docData = {
    title: payload.title,
    content: payload.content,
    isUrgent: Boolean(payload.isUrgent),
    createdAt: new Date().toISOString(),
  };
  const created = await addDoc(collection(db, 'announcements'), docData);
  return { id: created.id, ...docData };
};

export const deleteAnnouncementDoc = async (id) => {
  requireFirestore();
  await deleteDoc(doc(db, 'announcements', String(id)));
  return { message: 'Announcement deleted' };
};

export const createDateDoc = async (payload) => {
  requireFirestore();
  const docData = {
    title: payload.title,
    eventDate: payload.eventDate,
    description: payload.description || '',
    createdAt: new Date().toISOString(),
  };
  const created = await addDoc(collection(db, 'important_dates'), docData);
  return { id: created.id, ...docData };
};

export const deleteDateDoc = async (id) => {
  requireFirestore();
  await deleteDoc(doc(db, 'important_dates', String(id)));
  return { message: 'Date deleted' };
};

export const createFaqDoc = async (payload) => {
  requireFirestore();
  const docData = {
    question: payload.question,
    answer: payload.answer,
    createdAt: new Date().toISOString(),
  };
  const created = await addDoc(collection(db, 'faqs'), docData);
  return { id: created.id, ...docData };
};

export const deleteFaqDoc = async (id) => {
  requireFirestore();
  await deleteDoc(doc(db, 'faqs', String(id)));
  return { message: 'FAQ deleted' };
};

// One-click Admin Firestore Seeder (populates all 13 Establishments, 82 Depts, 6 Programmes, 7 Guides, Announcements, Dates, FAQs)
export const seedOfficialDataToFirestore = async () => {
  requireFirestore();
  const batch = writeBatch(db);

  UB_ESTABLISHMENTS_DATA.forEach((est) => {
    batch.set(doc(db, 'establishments', String(est.id)), est);
  });
  UB_DEPARTMENTS_DATA.forEach((dept) => {
    batch.set(doc(db, 'departments', String(dept.id)), dept);
  });
  UB_PROGRAMMES_DATA.forEach((prog) => {
    batch.set(doc(db, 'programmes', String(prog.id)), prog);
  });
  UB_GUIDES_DATA.forEach((guide) => {
    batch.set(doc(db, 'guides', String(guide.id)), guide);
  });
  UB_ANNOUNCEMENTS_DATA.forEach((ann) => {
    batch.set(doc(db, 'announcements', String(ann.id)), ann);
  });
  UB_IMPORTANT_DATES_DATA.forEach((d) => {
    batch.set(doc(db, 'important_dates', String(d.id)), d);
  });
  UB_FAQS_DATA.forEach((faq) => {
    batch.set(doc(db, 'faqs', String(faq.id)), faq);
  });

  await batch.commit();
  return {
    message: 'Official University of Buea dataset seeded to Cloud Firestore successfully!',
    counts: {
      establishments: UB_ESTABLISHMENTS_DATA.length,
      departments: UB_DEPARTMENTS_DATA.length,
      programmes: UB_PROGRAMMES_DATA.length,
      guides: UB_GUIDES_DATA.length,
    },
  };
};
