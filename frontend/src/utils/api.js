import { auth } from '../firebase/config';
import {
  getUserProfile,
  loginUser,
  registerUser,
  updateProfileData,
  fetchEstablishments,
  fetchDepartments,
  fetchProgrammes,
  fetchGuides,
  fetchFeaturedGuides,
  fetchGuideBySlug,
  fetchAnnouncements,
  fetchImportantDates,
  fetchFaqs,
  fetchStats,
  fetchMyGuidesProgress,
  startGuideProgress,
  updateGuideProgress,
  resetGuideProgress,
  createGuideDoc,
  deleteGuideDoc,
  createEstablishmentDoc,
  deleteEstablishmentDoc,
  createAnnouncementDoc,
  deleteAnnouncementDoc,
  createDateDoc,
  deleteDateDoc,
  createFaqDoc,
  deleteFaqDoc,
  seedOfficialDataToFirestore,
} from '../firebase/firestoreService';

// Parse URL path and query params from strings like '/departments?establishmentId=7'
const parseUrl = (rawUrl, configParams = {}) => {
  const [pathPart, queryPart] = String(rawUrl || '').split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const params = { ...configParams };
  if (queryPart) {
    const sp = new URLSearchParams(queryPart);
    sp.forEach((v, k) => {
      params[k] = v;
    });
  }
  return { path, params };
};

const ok = (data) => ({ data });

/**
 * Firebase API Adapter:
 * Preserves an Axios-like interface (api.get, api.post, api.put, api.delete)
 * while routing all calls directly to Firebase Authentication and Cloud Firestore.
 */
const api = {
  async get(rawUrl, config = {}) {
    const { path, params } = parseUrl(rawUrl, config?.params);

    if (path === '/auth/me') {
      if (!auth?.currentUser) return ok(null);
      return ok(await getUserProfile(auth.currentUser.uid));
    }
    if (path === '/establishments') {
      return ok(await fetchEstablishments());
    }
    if (path === '/departments') {
      return ok(await fetchDepartments(params.establishmentId));
    }
    if (path === '/programmes') {
      return ok(await fetchProgrammes(params.departmentId));
    }
    if (path === '/guides/featured') {
      return ok(await fetchFeaturedGuides());
    }
    if (path === '/guides') {
      return ok(await fetchGuides(params));
    }
    if (path.startsWith('/guides/')) {
      const slug = path.replace('/guides/', '');
      return ok(await fetchGuideBySlug(slug));
    }
    if (path === '/progress/my-guides') {
      return ok(await fetchMyGuidesProgress());
    }
    if (path === '/announcements') {
      return ok(await fetchAnnouncements());
    }
    if (path === '/important-dates') {
      return ok(await fetchImportantDates());
    }
    if (path === '/faqs') {
      return ok(await fetchFaqs());
    }
    if (path === '/stats') {
      return ok(await fetchStats());
    }

    throw new Error(`Unsupported GET route: ${path}`);
  },

  async post(rawUrl, body = {}) {
    const { path } = parseUrl(rawUrl);

    if (path === '/auth/login') {
      return ok(await loginUser(body.identifier, body.password));
    }
    if (path === '/auth/register') {
      return ok(await registerUser(body));
    }
    if (path.startsWith('/progress/start/')) {
      const guideId = path.replace('/progress/start/', '');
      return ok(await startGuideProgress(guideId));
    }
    if (path === '/guides') {
      return ok(await createGuideDoc(body));
    }
    if (path === '/establishments') {
      return ok(await createEstablishmentDoc(body));
    }
    if (path === '/announcements') {
      return ok(await createAnnouncementDoc(body));
    }
    if (path === '/important-dates') {
      return ok(await createDateDoc(body));
    }
    if (path === '/faqs') {
      return ok(await createFaqDoc(body));
    }
    if (path === '/admin/seed') {
      return ok(await seedOfficialDataToFirestore());
    }

    throw new Error(`Unsupported POST route: ${path}`);
  },

  async put(rawUrl, body = {}) {
    const { path } = parseUrl(rawUrl);

    if (path === '/auth/profile') {
      return ok(await updateProfileData(body));
    }
    if (path.startsWith('/progress/update/')) {
      const guideId = path.replace('/progress/update/', '');
      return ok(await updateGuideProgress(guideId, body));
    }

    throw new Error(`Unsupported PUT route: ${path}`);
  },

  async delete(rawUrl) {
    const { path } = parseUrl(rawUrl);

    if (path.startsWith('/progress/reset/')) {
      const guideId = path.replace('/progress/reset/', '');
      return ok(await resetGuideProgress(guideId));
    }
    if (path.startsWith('/guides/')) {
      return ok(await deleteGuideDoc(path.replace('/guides/', '')));
    }
    if (path.startsWith('/establishments/')) {
      return ok(await deleteEstablishmentDoc(path.replace('/establishments/', '')));
    }
    if (path.startsWith('/announcements/')) {
      return ok(await deleteAnnouncementDoc(path.replace('/announcements/', '')));
    }
    if (path.startsWith('/important-dates/')) {
      return ok(await deleteDateDoc(path.replace('/important-dates/', '')));
    }
    if (path.startsWith('/faqs/')) {
      return ok(await deleteFaqDoc(path.replace('/faqs/', '')));
    }

    throw new Error(`Unsupported DELETE route: ${path}`);
  },
};

export default api;
