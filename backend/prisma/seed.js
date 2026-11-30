import { PrismaClient, Role, GuideCategory } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('--- Clearing old data (if any) ---');
  await prisma.userProgress.deleteMany();
  await prisma.guideStep.deleteMany();
  await prisma.requirement.deleteMany();
  await prisma.guide.deleteMany();
  await prisma.programme.deleteMany();
  await prisma.department.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.announcement.deleteMany();
  await prisma.importantDate.deleteMany();
  await prisma.faq.deleteMany();
  await prisma.user.deleteMany();
  await prisma.establishment.deleteMany();

  console.log('--- Seeding Establishments & Departments (Faculties, Colleges, Schools & ICT Academy) ---');

  // =========================================================================
  // SECTION 1 — FACULTIES (Headed by Deans) · alphabetical by faculty name
  // =========================================================================

  // ── 1. Faculty of Agriculture and Veterinary Medicine (FAVM) ─────────────
  const favm = await prisma.establishment.create({
    data: {
      name: 'Faculty of Agriculture and Veterinary Medicine',
      shortName: 'FAVM',
      description: 'Leading innovations in agribusiness, animal health, veterinary medicine, forestry, wildlife, and food security.',
      location: 'FAVM Agro-Tech Hub & Research Farms, Lower Campus',
      image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80',
    },
  });
  for (const name of [
    'Agricultural Economics and Agribusiness (AEB)',
    'Agricultural Extension and Rural Development (AERD)',
    'Agronomic and Applied Molecular Sciences (AAMS)',
    'Animal Science (ANS)',
    'Fisheries and Aquatic Resources Management (FAREM)',
    'Food Science and Technology (FST)',
    'Forestry and Wildlife (FOR)',
    'Veterinary Medicine (VM)',
  ]) {
    await prisma.department.create({ data: { name, establishmentId: favm.id } });
  }

  // ── 2. Faculty of Arts (FA) ───────────────────────────────────────────────
  const fa = await prisma.establishment.create({
    data: {
      name: 'Faculty of Arts',
      shortName: 'FA',
      description: 'Preserving African cultural heritage, linguistics, and literature through creative arts, history, and bilingual communication.',
      location: 'Faculty of Arts Complex, South Campus, University of Buea',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80',
    },
  });
  for (const name of [
    'Bilingual and Communication Studies',
    'English and Cultural Studies (ENG)',
    'French',
    'History and African Civilization (HIS)',
    'Linguistics (LIN)',
    'Performing and Visual Arts (PVA)',
  ]) {
    await prisma.department.create({ data: { name, establishmentId: fa.id } });
  }

  // ── 3. Faculty of Education (FED) ────────────────────────────────────────
  const fed = await prisma.establishment.create({
    data: {
      name: 'Faculty of Education',
      shortName: 'FED',
      description: 'Shaping future pedagogical leaders, educational psychologists, curriculum designers, and information specialists.',
      location: 'Faculty of Education Quadrangle, South Campus',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
    },
  });
  for (const name of [
    'Curriculum Studies and Teaching (CST)',
    'Educational Foundations and Administration (EFA)',
    'Educational Psychology (EPY)',
    'Library, Archival and Information Sciences (LSE)',
  ]) {
    await prisma.department.create({ data: { name, establishmentId: fed.id } });
  }

  // ── 4. Faculty of Engineering and Technology (FET) ───────────────────────
  const fet = await prisma.establishment.create({
    data: {
      name: 'Faculty of Engineering and Technology',
      shortName: 'FET',
      description: 'Pioneering world-class engineering, computing, electronics, and applied technology education in Central Africa.',
      location: 'FET Complex, Upper Campus, University of Buea',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    },
  });
  let ceDeptFET = null;
  let eeDeptFET = null;
  for (const name of [
    'Civil and Architectural Engineering',
    'Computer Engineering',
    'Electrical and Electronic Engineering',
    'Mechanical and Industrial Engineering',
  ]) {
    const d = await prisma.department.create({ data: { name, establishmentId: fet.id } });
    if (name === 'Computer Engineering') ceDeptFET = d;
    if (name.includes('Electrical and Electronic')) eeDeptFET = d;
  }

  // ── 5. Faculty of Health Sciences (FHS) ──────────────────────────────────
  const fhs = await prisma.establishment.create({
    data: {
      name: 'Faculty of Health Sciences',
      shortName: 'FHS',
      description: 'Training exemplary medical doctors, nurses, midwives, laboratory scientists, and public health practitioners.',
      location: 'FHS Complex, University of Buea Main Campus',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    },
  });
  let medDeptFHS = null;
  for (const name of [
    'Biomedical Sciences',
    'Internal Medicine and Paediatrics',
    'Medical Laboratory Sciences',
    'Nursing (and Midwifery)',
    'Obstetrics and Gynaecology',
    'Public Health and Hygiene',
    'Surgery and Specialties',
  ]) {
    const d = await prisma.department.create({ data: { name, establishmentId: fhs.id } });
    if (name.includes('Internal Medicine')) medDeptFHS = d;
  }

  // ── 6. Faculty of Laws and Political Science (FLPS) ──────────────────────
  const flps = await prisma.establishment.create({
    data: {
      name: 'Faculty of Laws and Political Science',
      shortName: 'FLPS',
      description: 'Promoting justice, constitutional governance, business law, international relations, and public administration.',
      location: 'Faculty of Law Complex & Moot Court, Main Campus',
      image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80',
    },
  });
  for (const name of [
    'Business Law (BUL)',
    'English Law (LAW)',
    'French Private Law / Civil Law (FLP)',
    'International Relations and Conflict Resolution (IRC)',
    'Political Science and Comparative Politics (POS)',
    'Public Law and Public Administration (PUL-PUA)',
  ]) {
    await prisma.department.create({ data: { name, establishmentId: flps.id } });
  }

  // ── 7. Faculty of Science (FS) ────────────────────────────────────────────
  const fs = await prisma.establishment.create({
    data: {
      name: 'Faculty of Science',
      shortName: 'FS',
      description: 'Fostering excellence in foundational, applied, computational, and natural science research and discovery.',
      location: 'Science Quadrangle & Laboratory Buildings, University of Buea',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
    },
  });
  let csDeptFS = null;
  for (const name of [
    'Animal Biology (ZAP)',
    'Biochemistry and Molecular Biology (BMB)',
    'Chemistry (CHM)',
    'Computer Science (CSC)',
    'Environmental Science (ENV)',
    'Geology (GLY)',
    'Mathematics (MAT)',
    'Microbiology and Parasitology (MBP)',
    'Physics',
    'Plant Science',
  ]) {
    const d = await prisma.department.create({ data: { name, establishmentId: fs.id } });
    if (name.includes('Computer Science')) csDeptFS = d;
  }

  // ── 8. Faculty of Social and Management Sciences (FSMS) ──────────────────
  const fsms = await prisma.establishment.create({
    data: {
      name: 'Faculty of Social and Management Sciences',
      shortName: 'FSMS',
      description: 'Educating ethical managers, accountants, economists, journalists, and social policy analysts for global leadership.',
      location: 'FSMS Administrative Building, Central Campus',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    },
  });
  for (const name of [
    'Accounting',
    'Banking and Finance (BNF)',
    'Economics and Management (ECN)',
    'Geography (GEO)',
    'Journalism and Mass Communication (JMC)',
    'Management (MGT)',
    'Sociology and Anthropology (SOC-ANT)',
    'Women and Gender Studies (WGS)',
  ]) {
    await prisma.department.create({ data: { name, establishmentId: fsms.id } });
  }

  // =========================================================================
  // SECTION 2 — COLLEGES & SCHOOLS (Headed by Directors) · alphabetical
  // =========================================================================

  // ── 1. Advanced School of Translators and Interpreters (ASTI) ────────────
  const asti = await prisma.establishment.create({
    data: {
      name: 'Advanced School of Translators and Interpreters',
      shortName: 'ASTI',
      description: 'Premier bilingual institution in Africa for top-tier conference interpretation, translation, and intercultural studies.',
      location: 'ASTI Ultra-Modern Complex, Central Campus',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
    },
  });
  for (const name of [
    'Division I – Translation (Translation and Translation Studies)',
    'Division II – Interpretation (Interpretation and Interpreting Studies)',
    'Division III – Bilingual Communication & Intercultural Studies',
  ]) {
    await prisma.department.create({ data: { name, establishmentId: asti.id } });
  }

  // ── 2. College of Technology (COT) ───────────────────────────────────────
  const cot = await prisma.establishment.create({
    data: {
      name: 'College of Technology',
      shortName: 'COT',
      description: 'Hands-on practical technological engineering, renewable energy, and applied industrial computing.',
      location: 'COT Technology Complex, East Wing, University of Buea',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80',
    },
  });
  let cotCE = null;
  for (const name of [
    'Computer Engineering',
    'Electrical and Electronic Engineering',
    'Mechanical Engineering',
    'Renewable Engineering',
  ]) {
    const d = await prisma.department.create({ data: { name, establishmentId: cot.id } });
    if (name === 'Computer Engineering') cotCE = d;
  }

  // ── 3. Higher Technical Teachers' Training College (HTTTC – Kumba) ───────
  const htttc = await prisma.establishment.create({
    data: {
      name: "Higher Technical Teachers' Training College",
      shortName: 'HTTTC',
      description: 'Specialized technical and vocational teacher education institution equipping educators for secondary and technical colleges.',
      location: 'HTTTC Campus, Kumba, South West Region',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
    },
  });
  for (const name of [
    'Administrative Techniques (Information Management & Communication)',
    'Agriculture',
    'Civil Engineering and Forestry Techniques',
    'Computer Sciences (Industrial Computing, ICT)',
    'Electrical and Power Engineering',
    'Guidance Counselling',
    'Law',
    'Management Sciences (Accountancy, Management, Marketing)',
    'Mechanical Engineering (Mechanical Design, Automotive)',
    'Renewable Energy',
    'Science of Education',
    'Social Economy and Family Management',
    'Topography and Real Estate Management',
    'Tourism and Hospitality Management',
  ]) {
    await prisma.department.create({ data: { name, establishmentId: htttc.id } });
  }

  // ── 4. Higher Teachers' Training College (HTTC – Buea) ───────────────────
  const httc = await prisma.establishment.create({
    data: {
      name: "Higher Teachers' Training College",
      shortName: 'HTTC',
      description: 'Premier general teacher education college preparing high-caliber educators in science, languages, and humanities.',
      location: 'HTTC Complex, Main Campus, Buea',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=80',
    },
  });
  for (const name of [
    'Foundations and Educational Leadership',
    'Languages and Literatures Education',
    'Science and Mathematics Education',
    'Social Sciences and Humanities Education',
  ]) {
    await prisma.department.create({ data: { name, establishmentId: httc.id } });
  }

  // =========================================================================
  // SECTION 3 — ICT CERTIFICATION PROGRAMS & ACADEMY
  // =========================================================================

  const ictCert = await prisma.establishment.create({
    data: {
      name: 'UB IT Centre & ICT Certification Academy',
      shortName: 'ICT-CERT',
      description: 'Professional industry-standard certifications in Database Administration, Data Analysis, Cybersecurity, and Cisco Networking.',
      location: 'UB Information Technology Centre (ITC), Central Library Annex',
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
    },
  });
  let ciscoDept = null;
  for (const name of [
    'Cisco Network Academy (CCNA Routing & Switching, IT Essentials)',
    'Cybersecurity and Information Assurance Track',
    'Data Analysis and Business Intelligence Track',
    'Database Administration Academy',
  ]) {
    const d = await prisma.department.create({ data: { name, establishmentId: ictCert.id } });
    if (name.includes('Cisco')) ciscoDept = d;
  }

  console.log('--- Seeding Representative Programmes ---');
  const bengCE = await prisma.programme.create({
    data: {
      name: 'Bachelor of Engineering in Computer Engineering',
      code: 'BENG-CE',
      duration: '4 Years',
      description: 'Curriculum covering computer architecture, embedded hardware, networks, and distributed systems.',
      departmentId: ceDeptFET.id,
    },
  });

  const bengEE = await prisma.programme.create({
    data: {
      name: 'Bachelor of Engineering in Electrical and Electronic Engineering',
      code: 'BENG-EE',
      duration: '4 Years',
      description: 'Power engineering, telecommunications, instrumentation, and control system automation.',
      departmentId: eeDeptFET.id,
    },
  });

  const bscCS = await prisma.programme.create({
    data: {
      name: 'Bachelor of Science in Computer Science',
      code: 'BSC-CSC',
      duration: '3 Years',
      description: 'Theoretical foundations of algorithms, databases, data structures, and intelligent systems.',
      departmentId: csDeptFS.id,
    },
  });

  const mdMedicine = await prisma.programme.create({
    data: {
      name: 'Doctor of Medicine (M.D.)',
      code: 'MD-MED',
      duration: '7 Years',
      description: 'Rigorous clinical medical education, surgery, diagnostics, internal medicine, and community healthcare.',
      departmentId: medDeptFHS.id,
    },
  });

  const btechCOT = await prisma.programme.create({
    data: {
      name: 'Bachelor of Technology in Software and Computer Engineering',
      code: 'BTECH-COT-CE',
      duration: '3 Years',
      description: 'Applied software development, mobile systems, full-stack web architectures, and industrial automation.',
      departmentId: cotCE.id,
    },
  });

  const ccnaProg = await prisma.programme.create({
    data: {
      name: 'Cisco Certified Network Associate (CCNA) & IT Essentials',
      code: 'CERT-CCNA',
      duration: '6 Months',
      description: 'Industry certification covering enterprise IP routing, switching, network security, and WAN architectures.',
      departmentId: ciscoDept.id,
    },
  });

  console.log('--- Seeding Default Accounts ---');
  const salt = await bcrypt.genSalt(10);
  const adminPassword = await bcrypt.hash('Admin@UB2026!', salt);
  const studentPassword = await bcrypt.hash('Student@UB2026!', salt);

  const admin = await prisma.user.create({
    data: {
      fullName: 'Dr. Mbah Fidelis (Dean of Student Affairs)',
      email: 'admin@ub.cm',
      matricule: 'UB-ADMIN-001',
      password: adminPassword,
      role: Role.SUPER_ADMIN,
      isVerified: true,
      profilePic: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    },
  });

  const student = await prisma.user.create({
    data: {
      fullName: 'Ihimbru Job',
      email: 'student@ub.cm',
      matricule: 'FE21A045',
      password: studentPassword,
      role: Role.STUDENT,
      isVerified: true,
      profilePic: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
      profile: {
        create: {
          establishmentId: fet.id,
          departmentId: ceDeptFET.id,
          programmeId: bengCE.id,
          level: 300,
          phone: '+237 670 123 456',
        },
      },
    },
  });

  console.log('--- Seeding Official Step-by-Step Guides ---');

  // Guide 1: First-Year Registration & Form B Submission
  const guide1 = await prisma.guide.create({
    data: {
      title: 'Complete First-Year Undergraduate Registration & Form B Guide',
      slug: 'first-year-undergraduate-registration-form-b',
      category: GuideCategory.REGISTRATION,
      summary: 'Essential walkthrough for newly admitted students: from tuition payment reconciliation to course selection, academic adviser signing, and final dossier submission.',
      establishmentId: fet.id,
      departmentId: ceDeptFET.id,
      programmeId: bengCE.id,
      level: 200,
      isPublished: true,
      views: 1420,
      steps: {
        create: [
          {
            stepNumber: 1,
            title: 'Confirm Admission & Activate Student Portal Account',
            description: 'Visit the UB online admission portal (ubuea.cm). Enter your Application ID and date of birth to download your official Admission Letter and note your generated Matricule.',
            locationTip: 'UB IT Centre Cyber Wing or personal computer with internet connection',
          },
          {
            stepNumber: 2,
            title: 'Pay First Installment of Tuition Fees',
            description: 'Deposit 50,000 FCFA at designated bank partners (CamCCUL, Express Union, or NFC Bank) using your Matricule as payment reference. Preserve original payment receipts.',
            locationTip: 'CamCCUL UB Campus Branch (Near Faculty of Arts junction) or Express Union Molyko',
          },
          {
            stepNumber: 3,
            title: 'Undergo Mandatory Medical Examination',
            description: 'Proceed to the University Health Centre with your payment receipt and 2 passport photos. Undergo chest X-Ray, blood testing, and eye screening to receive your Medical Fitness Certificate.',
            locationTip: 'UB Medical Centre (Opposite Faculty of Health Sciences building)',
          },
          {
            stepNumber: 4,
            title: 'Register First-Semester Courses Online & Print Form B',
            description: 'Log into the student portal using your matricule and password. Select required core courses and electives as directed by your Faculty prospectus, then generate and print 4 copies of Form B.',
            locationTip: 'Online via UB Student Portal',
          },
          {
            stepNumber: 5,
            title: 'Meet Departmental Academic Adviser for Endorsement',
            description: 'Take your printed Form B copies, admission letter, and medical certificate to your assigned academic adviser for course confirmation and signatures.',
            locationTip: 'Department Secretariat / Academic Adviser Office',
          },
          {
            stepNumber: 6,
            title: 'Deposit Physical Dossier at Faculty Secretariat',
            description: 'Submit two stamped copies of Form B alongside certified GCE results slips and birth certificate copy to the Faculty Academic Records desk for permanent archival.',
            locationTip: "Dean's Secretariat, Faculty Administrative Block",
          },
        ],
      },
      requirements: {
        create: [
          { name: 'Official UB Admission Notification Letter', isMandatory: true },
          { name: 'Tuition Fee Bank Payment Receipt (Original + 2 copies)', isMandatory: true },
          { name: 'Signed Medical Fitness Certificate from UB Clinic', isMandatory: true },
          { name: 'Certified True Copy of Birth Certificate', isMandatory: true },
          { name: 'Certified Copies of GCE Ordinary and Advanced Level Slips', isMandatory: true },
          { name: '4 Recent Color Passport-Size Photographs (White background)', isMandatory: true },
        ],
      },
    },
  });

  // Guide 2: Medical Fitness Screening
  const guide2 = await prisma.guide.create({
    data: {
      title: 'Annual Student Medical Fitness Screening & Clearance',
      slug: 'annual-student-medical-fitness-screening',
      category: GuideCategory.MEDICAL,
      summary: 'Step-by-step instructions to complete the obligatory health examination and secure medical clearance for registration and examination eligibility.',
      establishmentId: fhs.id,
      level: 200,
      isPublished: true,
      views: 980,
      steps: {
        create: [
          {
            stepNumber: 1,
            title: 'Obtain Medical Booklet & Clearance Token',
            description: 'Present your student identification or admission slip at the reception desk of the UB Medical Centre to purchase the official student health booklet.',
            locationTip: 'UB Health Centre Reception, Building Ground Floor',
          },
          {
            stepNumber: 2,
            title: 'Sample Collection for Diagnostic Lab Tests',
            description: 'Undergo venipuncture for blood typing and screening. Provide urine and stool samples as instructed by the medical laboratory technologist.',
            locationTip: 'Medical Centre Laboratory Unit, Room 04',
          },
          {
            stepNumber: 3,
            title: 'Chest Radiography (X-Ray)',
            description: 'Complete chest X-ray screening for pulmonary clearance. Results are automatically appended to your physical medical booklet within 24 hours.',
            locationTip: 'Radiology Wing, Behind Main Clinic',
          },
          {
            stepNumber: 4,
            title: 'Physician Consultation & Final Certification Stamp',
            description: 'The consulting physician reviews vital signs, test outputs, and signs your Medical Fitness Certificate.',
            locationTip: 'Doctor Consultation Room 2, First Floor',
          },
        ],
      },
      requirements: {
        create: [
          { name: 'UB Student ID Card or Admission Letter', isMandatory: true },
          { name: 'Medical Booklet fee (5,000 FCFA)', isMandatory: true },
          { name: '2 Passport-size photographs', isMandatory: true },
        ],
      },
    },
  });

  // Guide 3: Tuition Fee Payment
  const guide3 = await prisma.guide.create({
    data: {
      title: 'UB Tuition Fee Payment & Automated Portal Reconciliation',
      slug: 'ub-tuition-fee-payment-portal-reconciliation',
      category: GuideCategory.FEES,
      summary: 'Learn how to generate bank payment codes, deposit installments without penalties, and resolve unverified payments on the student portal.',
      isPublished: true,
      views: 1845,
      steps: {
        create: [
          {
            stepNumber: 1,
            title: 'Generate Payment Voucher on Student Portal',
            description: 'Navigate to the Fees tab on the UB portal. Select Installment 1 or 2, verify your matricule and academic session, and click "Print Payment Voucher".',
            locationTip: 'UB Portal (https://ubuea.cm/portal)',
          },
          {
            stepNumber: 2,
            title: 'Deposit Funds at Certified Banking Partner',
            description: 'Present the voucher to the teller at CamCCUL, Express Union, or NFC Bank. Verify that the receipt bears your exact matricule and full legal names.',
            locationTip: 'Any accredited UB Bank Branch in Molyko / Buea',
          },
          {
            stepNumber: 3,
            title: 'Automated Synchronization & Receipt Printing',
            description: 'Allow 2 to 6 hours for automatic banking reconciliation. Log back into the portal to download your official UB Electronic Payment Receipt.',
            locationTip: 'Student Portal Dashboard',
          },
          {
            stepNumber: 4,
            title: 'Physical Accounting Clearance (For Discrepancies)',
            description: 'If your payment is unreflected after 24 hours, take your original bank stamped receipt to the Bursar Office for immediate manual validation.',
            locationTip: 'Central Administration Building, Finance Division, Room 14',
          },
        ],
      },
      requirements: {
        create: [
          { name: 'Official Matricule Number', isMandatory: true },
          { name: 'Tuition Fee amount (50,000 FCFA per academic year for Cameroonians)', isMandatory: true },
          { name: 'Original Bank Deposit Slip', isMandatory: true },
        ],
      },
    },
  });

  // Guide 4: Cisco & ICT Certification Enrollment
  const guide4 = await prisma.guide.create({
    data: {
      title: 'ICT Professional Certification Enrollment & Lab Access',
      slug: 'ict-professional-certification-enrollment-lab-access',
      category: GuideCategory.OTHER,
      summary: 'Enrollment guidelines for Cisco CCNA, Cybersecurity, Database Administration, and Data Analysis tracks organized at the UB IT Centre.',
      establishmentId: ictCert.id,
      departmentId: ciscoDept.id,
      programmeId: ccnaProg.id,
      isPublished: true,
      views: 1290,
      steps: {
        create: [
          {
            stepNumber: 1,
            title: 'Select Specialization Track & Register at IT Centre',
            description: 'Choose your desired track (Cisco CCNA, Cybersecurity, Data Analysis, or Database Administration). Complete registration form at IT Centre Front Desk.',
            locationTip: 'UB IT Centre Reception, Ground Floor',
          },
          {
            stepNumber: 2,
            title: 'Pay Certification Training Fees at Financial Desk',
            description: 'Pay the subsidized student training fee at the IT Centre finance counter and receive your official registration receipt and Student Training ID.',
            locationTip: 'IT Centre Finance Window, Room 03',
          },
          {
            stepNumber: 3,
            title: 'Cisco NetAcad / Lab Portal Account Provisioning',
            description: 'Receive your Cisco NetAcad or lab cloud portal credentials via email. Verify access to interactive lab simulations and packet tracer modules.',
            locationTip: 'Online & IT Centre Network Simulation Lab 2',
          },
          {
            stepNumber: 4,
            title: 'Attend Practical Bootcamps & Complete Final Certification Exam',
            description: 'Participate in hands-on weekend or evening lab sessions. Sit for the proctored certification exam to earn your globally recognized credential.',
            locationTip: 'IT Centre Advanced Certification Exam Hall',
          },
        ],
      },
      requirements: {
        create: [
          { name: 'UB Matricule or Student Identification Card', isMandatory: true },
          { name: 'Certification Course Fee Receipt', isMandatory: true },
          { name: 'Valid personal email address for NetAcad enrollment', isMandatory: true },
        ],
      },
    },
  });

  // Guide 5: Biometric Student ID Card
  const guide5 = await prisma.guide.create({
    data: {
      title: 'Biometric Student ID Card Processing & Collection',
      slug: 'biometric-student-id-card-processing',
      category: GuideCategory.ID_CARD,
      summary: 'Full protocol for enrollment in the University biometric system, fingerprint capture, and smart card collection.',
      isPublished: true,
      views: 1120,
      steps: {
        create: [
          {
            stepNumber: 1,
            title: 'Complete Biometric Bio-data Form Online',
            description: 'Update your student bio-data profile with verified contact details, blood group, and emergency guardian information.',
            locationTip: 'UB Portal > Profile Settings',
          },
          {
            stepNumber: 2,
            title: 'Physical Biometrics Enrollment & Photo Capture',
            description: 'Present your Form B and tuition receipt at the IT Centre Capture Station. A staff member will capture digital fingerprints, facial portrait, and electronic signature.',
            locationTip: 'IT Centre Annex, Ground Floor Room 02',
          },
          {
            stepNumber: 3,
            title: 'Card Production Notice & Collection Schedule',
            description: 'Monitor your student portal or departmental notice board for the batch distribution timetable. Collect your laminated biometric smart card upon presentation of your national CNI or passport.',
            locationTip: 'Departmental Secretariat or IT Centre Distribution Desk',
          },
        ],
      },
      requirements: {
        create: [
          { name: 'Endorsed Form B for Current Academic Year', isMandatory: true },
          { name: 'Tuition Fee Payment Receipt', isMandatory: true },
          { name: 'National Identity Card (CNI) or Valid Passport', isMandatory: true },
        ],
      },
    },
  });

  // Guide 6: Final Year Graduation Clearance
  const guide6 = await prisma.guide.create({
    data: {
      title: 'Final Year Graduation & Academic Transcript Clearance Workflow',
      slug: 'final-year-graduation-academic-transcript-clearance',
      category: GuideCategory.CLEARANCE,
      summary: 'Comprehensive multi-departmental clearance protocol required to obtain degree attestations, official transcripts, and graduation gown rental.',
      isPublished: true,
      views: 750,
      steps: {
        create: [
          {
            stepNumber: 1,
            title: 'Obtain General Clearance Booklet (Form C)',
            description: 'Purchase and collect the official clearance booklet from the Chancellery Academic Affairs window.',
            locationTip: 'Chancellery Building, Ground Floor, Academic Records Wing',
          },
          {
            stepNumber: 2,
            title: 'University Main Library Clearance',
            description: 'Present the clearance booklet at the circulation desk. Confirm all loaned reference textbooks and thesis materials have been returned without overdue fines.',
            locationTip: 'UB Main Library, First Floor Circulation Desk',
          },
          {
            stepNumber: 3,
            title: 'Departmental Head & Laboratory Clearance',
            description: 'Obtain sign-offs from laboratory managers and the Departmental HOD confirming thesis deposit and lab inventory return.',
            locationTip: 'Department Secretariat',
          },
          {
            stepNumber: 4,
            title: 'Dean of Faculty Clearance & Approval',
            description: 'Submit your completed booklet for the Faculty Dean seal and signature verifying successful completion of all required credit benchmarks.',
            locationTip: "Dean's Secretariat",
          },
          {
            stepNumber: 5,
            title: 'Central Bursar Financial Audit',
            description: 'The Bursary checks all years of tuition payments to ensure zero financial liabilities before endorsing the final certificate release.',
            locationTip: 'Bursary Division, Central Administration Block',
          },
        ],
      },
      requirements: {
        create: [
          { name: 'Original Clearance Booklet (Form C)', isMandatory: true },
          { name: 'UB Library User Card', isMandatory: true },
          { name: 'All Previous Tuition Payment Receipts', isMandatory: true },
          { name: 'Hardbound Copy of Approved Final Year Project Thesis', isMandatory: true },
        ],
      },
    },
  });

  // Guide 7: UB Academic Structure Overview
  const guide7 = await prisma.guide.create({
    data: {
      title: 'University of Buea – Complete Academic Structure: Faculties, Colleges & Schools',
      slug: 'ub-complete-academic-structure-faculties-colleges-schools',
      category: GuideCategory.OTHER,
      summary: 'A comprehensive directory of all UB academic establishments — 8 Faculties headed by Deans, 4 Colleges & Schools headed by Directors, and specialized ICT Certification programs — with their constituent departments and divisions.',
      isPublished: true,
      views: 2100,
      steps: {
        create: [
          // ── FACULTIES (alphabetical) ────────────────────────────────────
          {
            stepNumber: 1,
            title: 'Faculty of Agriculture and Veterinary Medicine (FAVM)',
            description: 'Headed by a Dean. Departments: Agricultural Economics and Agribusiness (AEB) | Agricultural Extension and Rural Development (AERD) | Agronomic and Applied Molecular Sciences (AAMS) | Animal Science (ANS) | Fisheries and Aquatic Resources Management (FAREM) | Food Science and Technology (FST) | Forestry and Wildlife (FOR) | Veterinary Medicine (VM). Leads agribusiness, animal health, and food security innovations.',
            locationTip: 'FAVM Agro-Tech Hub & Research Farms, Lower Campus',
          },
          {
            stepNumber: 2,
            title: 'Faculty of Arts (FA)',
            description: 'Headed by a Dean. Departments: Bilingual and Communication Studies | English and Cultural Studies (ENG) | French | History and African Civilization (HIS) | Linguistics (LIN) | Performing and Visual Arts (PVA). Focuses on preserving African cultural heritage, linguistics, literature, and bilingual communication.',
            locationTip: 'Faculty of Arts Complex, South Campus, University of Buea',
          },
          {
            stepNumber: 3,
            title: 'Faculty of Education (FED)',
            description: 'Headed by a Dean. Departments: Curriculum Studies and Teaching (CST) | Educational Foundations and Administration (EFA) | Educational Psychology (EPY) | Library, Archival and Information Sciences (LSE). Shapes future pedagogical leaders, educational psychologists, curriculum designers, and information specialists.',
            locationTip: 'Faculty of Education Quadrangle, South Campus',
          },
          {
            stepNumber: 4,
            title: 'Faculty of Engineering and Technology (FET)',
            description: 'Headed by a Dean. Departments: Civil and Architectural Engineering | Computer Engineering | Electrical and Electronic Engineering | Mechanical and Industrial Engineering. Pioneers world-class engineering, computing, electronics, and applied technology education.',
            locationTip: 'FET Complex, Upper Campus, University of Buea',
          },
          {
            stepNumber: 5,
            title: 'Faculty of Health Sciences (FHS)',
            description: 'Headed by a Dean. Departments: Biomedical Sciences | Internal Medicine and Paediatrics | Medical Laboratory Sciences | Nursing (and Midwifery) | Obstetrics and Gynaecology | Public Health and Hygiene | Surgery and Specialties. Trains medical doctors, nurses, laboratory scientists, and public health practitioners.',
            locationTip: 'FHS Complex, University of Buea Main Campus',
          },
          {
            stepNumber: 6,
            title: 'Faculty of Laws and Political Science (FLPS)',
            description: 'Headed by a Dean. Departments: Business Law (BUL) | English Law (LAW) | French Private Law / Civil Law (FLP) | International Relations and Conflict Resolution (IRC) | Political Science and Comparative Politics (POS) | Public Law and Public Administration (PUL-PUA). Promotes justice, constitutional governance, and international relations.',
            locationTip: 'Faculty of Law Complex & Moot Court, Main Campus',
          },
          {
            stepNumber: 7,
            title: 'Faculty of Science (FS)',
            description: 'Headed by a Dean. Departments: Animal Biology (ZAP) | Biochemistry and Molecular Biology (BMB) | Chemistry (CHM) | Computer Science (CSC) | Environmental Science (ENV) | Geology (GLY) | Mathematics (MAT) | Microbiology and Parasitology (MBP) | Physics | Plant Science. Fosters excellence in foundational, applied, computational, and natural sciences.',
            locationTip: 'Science Quadrangle & Laboratory Buildings, University of Buea',
          },
          {
            stepNumber: 8,
            title: 'Faculty of Social and Management Sciences (FSMS)',
            description: 'Headed by a Dean. Departments: Accounting | Banking and Finance (BNF) | Economics and Management (ECN) | Geography (GEO) | Journalism and Mass Communication (JMC) | Management (MGT) | Sociology and Anthropology (SOC-ANT) | Women and Gender Studies (WGS). Educates ethical managers, economists, journalists, and social policy analysts.',
            locationTip: 'FSMS Administrative Building, Central Campus',
          },
          // ── COLLEGES & SCHOOLS (alphabetical) ──────────────────────────
          {
            stepNumber: 9,
            title: 'Advanced School of Translators and Interpreters (ASTI)',
            description: 'Headed by a Director. Divisions: Division I – Translation (Translation and Translation Studies) | Division II – Interpretation (Interpretation and Interpreting Studies) | Division III – Bilingual Communication & Intercultural Studies (includes Bilingual Terminology/Lexicography and General Studies). Premier bilingual institution in Africa for conference interpretation and translation.',
            locationTip: 'ASTI Ultra-Modern Complex, Central Campus',
          },
          {
            stepNumber: 10,
            title: 'College of Technology (COT)',
            description: 'Headed by a Director. Departments: Computer Engineering | Electrical and Electronic Engineering | Mechanical Engineering | Renewable Engineering. Provides hands-on practical technological engineering education with emphasis on applied industrial computing and renewable energy.',
            locationTip: 'COT Technology Complex, East Wing, University of Buea',
          },
          {
            stepNumber: 11,
            title: "Higher Technical Teachers' Training College (HTTTC – Kumba Campus)",
            description: "Headed by a Director. Departments: Administrative Techniques (Information Management & Communication) | Agriculture | Civil Engineering and Forestry Techniques (Building & Public Works, Woodwork, Forestry Exploitation) | Computer Sciences (Industrial Computing, ICT) | Electrical and Power Engineering (Electronics, Electrotechnics) | Guidance Counselling | Law | Management Sciences (Accountancy, Management, Marketing) | Mechanical Engineering (Mechanical Design, Mechanical Manufacturing, Automobile Mechanics) | Renewable Energy | Science of Education | Social Economy and Family Management (Home Economics, Fashion Clothing & Textile) | Topography and Real Estate Management | Tourism and Hospitality Management (Tourism, Hotel Management). Specialized technical and vocational teacher education.",
            locationTip: 'HTTTC Campus, Kumba, South West Region',
          },
          {
            stepNumber: 12,
            title: "Higher Teachers' Training College (HTTC – Buea Campus)",
            description: "Headed by a Director. Departments: Foundations and Educational Leadership | Languages and Literatures Education | Science and Mathematics Education | Social Sciences and Humanities Education. Premier general teacher education college preparing high-caliber educators in science, languages, and humanities for secondary schools and higher institutions across Cameroon.",
            locationTip: 'HTTC Complex, Main Campus, Buea',
          },
          // ── ICT CERTIFICATION ───────────────────────────────────────────
          {
            stepNumber: 13,
            title: 'ICT Certification Programs (UB IT Centre)',
            description: 'In addition to degree programs, UB runs specialized industry-standard certification tracks: Cisco Network Academy (CCNA Routing & Switching, IT Essentials) | Cybersecurity and Information Assurance | Data Analysis and Business Intelligence | Database Administration. These programs run evening and weekend sessions designed for full-time students at subsidized rates.',
            locationTip: 'UB Information Technology Centre (ITC), Central Library Annex',
          },
        ],
      },
      requirements: {
        create: [
          { name: 'Valid UB Student ID or Admission Letter (to access Faculty offices)', isMandatory: true },
          { name: 'UB Academic Prospectus for your enrolled Faculty / College', isMandatory: true },
          { name: 'Departmental Course Handbook (available at Faculty Secretariat)', isMandatory: false },
          { name: 'UB Official Website (ubuea.cm) for the latest updates on academic structure', isMandatory: false },
        ],
      },
    },
  });

  // Track progress for default student
  await prisma.userProgress.create({
    data: {
      userId: student.id,
      guideId: guide1.id,
      currentStep: 3,
      isCompleted: false,
    },
  });

  await prisma.userProgress.create({
    data: {
      userId: student.id,
      guideId: guide3.id,
      currentStep: 4,
      isCompleted: true,
    },
  });

  await prisma.userProgress.create({
    data: {
      userId: student.id,
      guideId: guide7.id,
      currentStep: 1,
      isCompleted: false,
    },
  });

  console.log('--- Seeding Announcements ---');
  await prisma.announcement.create({
    data: {
      title: 'Deadline for First-Semester Form B Endorsement Extended',
      content: 'The Vice-Chancellor has graciously authorized a 1-week extension for course registration and Form B submission across all Faculties and Colleges. Students are urged to finalize adviser signatures promptly.',
      isUrgent: true,
    },
  });

  await prisma.announcement.create({
    data: {
      title: 'Registration Open for Cisco CCNA and Cybersecurity Certification Tracks',
      content: 'The UB IT Centre announces the commencement of registration for the 2026 Cisco Certified Network Associate (CCNA), Database Administration, and Cybersecurity professional certification programs.',
      isUrgent: false,
    },
  });

  await prisma.announcement.create({
    data: {
      title: 'Biometric Smart Card Distribution for Level 200 and Level 300 Students',
      content: 'Biometric Student ID cards for students enrolled in FET, COT, FHS, FS, and FAVM are now available for pickup at the IT Centre from 8:30 AM to 3:30 PM daily.',
      isUrgent: false,
    },
  });

  console.log('--- Seeding Important Dates ---');
  await prisma.importantDate.create({
    data: {
      title: '32nd University of Buea Matriculation Ceremony',
      eventDate: new Date('2026-11-28T09:00:00Z'),
      description: 'Official solemn assembly for all newly admitted undergraduate and postgraduate students at the Herbert N. Endeley Amphitheater.',
    },
  });

  await prisma.importantDate.create({
    data: {
      title: 'Semester I Continuous Assessments (CA) Window',
      eventDate: new Date('2026-12-14T08:00:00Z'),
      description: 'Faculty-wide midterm examinations and practical assessments representing 30% of final semester marks.',
    },
  });

  await prisma.importantDate.create({
    data: {
      title: 'Christmas & New Year Academic Recess',
      eventDate: new Date('2026-12-22T16:00:00Z'),
      description: 'Campus closes for the end-of-year holidays. Administrative offices resume operations on January 5th.',
    },
  });

  await prisma.importantDate.create({
    data: {
      title: 'First Semester Final Examinations Commencement',
      eventDate: new Date('2027-01-18T08:00:00Z'),
      description: 'Commencement of 70% final written examinations for all undergraduate degree programmes.',
    },
  });

  console.log('--- Seeding FAQs ---');
  await prisma.faq.create({
    data: {
      question: 'How do I resolve a missing course on my online Form B registration?',
      answer: 'If an elective or prerequisite course does not appear on your portal, contact your Departmental Course Coordinator immediately with your matricule and course code. They will assign the course code to your student profile via the faculty portal backend.',
    },
  });

  await prisma.faq.create({
    data: {
      question: 'Which banks are authorized for University of Buea tuition fee payment?',
      answer: 'Tuition fees must ONLY be deposited at authorized partner banks: CamCCUL (Buea branches), Express Union, and NFC Bank. Always verify that your exact matricule is printed on the bank receipt.',
    },
  });

  await prisma.faq.create({
    data: {
      question: 'Can I enroll in Cisco or Cybersecurity certification while pursuing a degree?',
      answer: 'Yes! UB ICT certification tracks (Cisco CCNA, Cybersecurity, Database Administration, and Data Analysis) run evening and weekend laboratory sessions designed specifically for full-time students at subsidized rates.',
    },
  });

  await prisma.faq.create({
    data: {
      question: 'What is the consequence of not completing the annual medical examination?',
      answer: 'Medical clearance is a mandatory prerequisite for course examination eligibility and ID card issuance. Students without signed medical clearance will be flagged on the portal and prevented from accessing final examination halls.',
    },
  });

  console.log('--- Seed completed successfully with all official UB Faculties, Colleges & Schools! ---');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
