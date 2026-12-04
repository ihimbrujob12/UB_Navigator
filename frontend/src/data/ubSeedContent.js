/**
 * Built-in Official UB Content (Programmes, Guides, Announcements, Dates, FAQs)
 * Used both as an offline/initial fallback when Firestore has not yet been seeded
 * and as the official seed payload for Firestore.
 */

import { UB_ESTABLISHMENTS_DATA, UB_DEPARTMENTS_DATA } from './ubEstablishmentsData';

const estByShort = Object.fromEntries(UB_ESTABLISHMENTS_DATA.map((e) => [e.shortName, e]));
const deptByName = (estShort, nameIncludes) => {
  const est = estByShort[estShort];
  if (!est) return null;
  const d = est.departments.find((dept) => dept.name.includes(nameIncludes));
  return d ? { ...d, establishment: { id: est.id, name: est.name, shortName: est.shortName, location: est.location } } : null;
};

export const UB_PROGRAMMES_DATA = [
  {
    id: 1,
    name: 'Bachelor of Engineering in Computer Engineering',
    code: 'BENG-CE',
    duration: '4 Years',
    description: 'Curriculum covering computer architecture, embedded hardware, networks, and distributed systems.',
    departmentId: deptByName('FET', 'Computer Engineering')?.id || 43,
    department: deptByName('FET', 'Computer Engineering'),
    _count: { guides: 2 },
  },
  {
    id: 2,
    name: 'Bachelor of Engineering in Electrical and Electronic Engineering',
    code: 'BENG-EE',
    duration: '4 Years',
    description: 'Power engineering, telecommunications, instrumentation, and control system automation.',
    departmentId: deptByName('FET', 'Electrical and Electronic Engineering')?.id || 44,
    department: deptByName('FET', 'Electrical and Electronic Engineering'),
    _count: { guides: 1 },
  },
  {
    id: 3,
    name: 'Bachelor of Science in Computer Science',
    code: 'BSC-CSC',
    duration: '3 Years',
    description: 'Theoretical foundations of algorithms, databases, data structures, and intelligent systems.',
    departmentId: deptByName('FS', 'Computer Science')?.id || 10,
    department: deptByName('FS', 'Computer Science'),
    _count: { guides: 1 },
  },
  {
    id: 4,
    name: 'Doctor of Medicine (M.D.)',
    code: 'MD-MED',
    duration: '7 Years',
    description: 'Rigorous clinical medical education, surgery, diagnostics, internal medicine, and community healthcare.',
    departmentId: deptByName('FHS', 'Internal Medicine')?.id || 36,
    department: deptByName('FHS', 'Internal Medicine'),
    _count: { guides: 1 },
  },
  {
    id: 5,
    name: 'Bachelor of Technology in Software and Computer Engineering',
    code: 'BTECH-COT-CE',
    duration: '3 Years',
    description: 'Applied software development, mobile systems, full-stack web architectures, and industrial automation.',
    departmentId: deptByName('COT', 'Computer Engineering')?.id || 57,
    department: deptByName('COT', 'Computer Engineering'),
    _count: { guides: 2 },
  },
  {
    id: 6,
    name: 'Cisco Certified Network Associate (CCNA) & IT Essentials',
    code: 'CERT-CCNA',
    duration: '6 Months',
    description: 'Industry certification covering enterprise IP routing, switching, network security, and WAN architectures.',
    departmentId: deptByName('ICT-CERT', 'Cisco')?.id || 82,
    department: deptByName('ICT-CERT', 'Cisco'),
    _count: { guides: 1 },
  },
];

const pickEstSummary = (shortName) => {
  const e = estByShort[shortName];
  return e ? { id: e.id, name: e.name, shortName: e.shortName, location: e.location } : null;
};

export const UB_GUIDES_DATA = [
  {
    id: 'guide-1',
    title: 'Complete First-Year Undergraduate Registration & Form B Guide',
    slug: 'first-year-undergraduate-registration-form-b',
    category: 'REGISTRATION',
    summary:
      'Essential walkthrough for newly admitted students: from tuition payment reconciliation to course selection, academic adviser signing, and final dossier submission.',
    establishmentId: estByShort.FET.id,
    establishment: pickEstSummary('FET'),
    departmentId: 43,
    department: { id: 43, name: 'Computer Engineering' },
    programmeId: 1,
    programme: { id: 1, name: 'Bachelor of Engineering in Computer Engineering', code: 'BENG-CE' },
    level: 200,
    isPublished: true,
    views: 1420,
    steps: [
      {
        id: 'g1-s1',
        stepNumber: 1,
        title: 'Confirm Admission & Activate Student Portal Account',
        description:
          'Visit the UB online admission portal (ubuea.cm). Enter your Application ID and date of birth to download your official Admission Letter and note your generated Matricule.',
        locationTip: 'UB IT Centre Cyber Wing or personal computer with internet connection',
      },
      {
        id: 'g1-s2',
        stepNumber: 2,
        title: 'Pay First Installment of Tuition Fees',
        description:
          'Deposit 50,000 FCFA at designated bank partners (CamCCUL, Express Union, or NFC Bank) using your Matricule as payment reference. Preserve original payment receipts.',
        locationTip: 'CamCCUL UB Campus Branch (Near Faculty of Arts junction) or Express Union Molyko',
      },
      {
        id: 'g1-s3',
        stepNumber: 3,
        title: 'Undergo Mandatory Medical Examination',
        description:
          'Proceed to the University Health Centre with your payment receipt and 2 passport photos. Undergo chest X-Ray, blood testing, and eye screening to receive your Medical Fitness Certificate.',
        locationTip: 'UB Medical Centre (Opposite Faculty of Health Sciences building)',
      },
      {
        id: 'g1-s4',
        stepNumber: 4,
        title: 'Register First-Semester Courses Online & Print Form B',
        description:
          'Log into the student portal using your matricule and password. Select required core courses and electives as directed by your Faculty prospectus, then generate and print 4 copies of Form B.',
        locationTip: 'Online via UB Student Portal',
      },
      {
        id: 'g1-s5',
        stepNumber: 5,
        title: 'Meet Departmental Academic Adviser for Endorsement',
        description:
          'Take your printed Form B copies, admission letter, and medical certificate to your assigned academic adviser for course confirmation and signatures.',
        locationTip: 'Department Secretariat / Academic Adviser Office',
      },
      {
        id: 'g1-s6',
        stepNumber: 6,
        title: 'Deposit Physical Dossier at Faculty Secretariat',
        description:
          'Submit two stamped copies of Form B alongside certified GCE results slips and birth certificate copy to the Faculty Academic Records desk for permanent archival.',
        locationTip: "Dean's Secretariat, Faculty Administrative Block",
      },
    ],
    requirements: [
      { id: 'g1-r1', name: 'Official UB Admission Notification Letter', isMandatory: true },
      { id: 'g1-r2', name: 'Tuition Fee Bank Payment Receipt (Original + 2 copies)', isMandatory: true },
      { id: 'g1-r3', name: 'Signed Medical Fitness Certificate from UB Clinic', isMandatory: true },
      { id: 'g1-r4', name: 'Certified True Copy of Birth Certificate', isMandatory: true },
      { id: 'g1-r5', name: 'Certified Copies of GCE Ordinary and Advanced Level Slips', isMandatory: true },
      { id: 'g1-r6', name: '4 Recent Color Passport-Size Photographs (White background)', isMandatory: true },
    ],
  },
  {
    id: 'guide-2',
    title: 'Annual Student Medical Fitness Screening & Clearance',
    slug: 'annual-student-medical-fitness-screening',
    category: 'MEDICAL',
    summary:
      'Step-by-step instructions to complete the obligatory health examination and secure medical clearance for registration and examination eligibility.',
    establishmentId: estByShort.FHS.id,
    establishment: pickEstSummary('FHS'),
    level: 200,
    isPublished: true,
    views: 980,
    steps: [
      {
        id: 'g2-s1',
        stepNumber: 1,
        title: 'Obtain Medical Booklet & Clearance Token',
        description:
          'Present your student identification or admission slip at the reception desk of the UB Medical Centre to purchase the official student health booklet.',
        locationTip: 'UB Health Centre Reception, Building Ground Floor',
      },
      {
        id: 'g2-s2',
        stepNumber: 2,
        title: 'Sample Collection for Diagnostic Lab Tests',
        description:
          'Undergo venipuncture for blood typing and screening. Provide urine and stool samples as instructed by the medical laboratory technologist.',
        locationTip: 'Medical Centre Laboratory Unit, Room 04',
      },
      {
        id: 'g2-s3',
        stepNumber: 3,
        title: 'Chest Radiography (X-Ray)',
        description:
          'Complete chest X-ray screening for pulmonary clearance. Results are automatically appended to your physical medical booklet within 24 hours.',
        locationTip: 'Radiology Wing, Behind Main Clinic',
      },
      {
        id: 'g2-s4',
        stepNumber: 4,
        title: 'Physician Consultation & Final Certification Stamp',
        description:
          'The consulting physician reviews vital signs, test outputs, and signs your Medical Fitness Certificate.',
        locationTip: 'Doctor Consultation Room 2, First Floor',
      },
    ],
    requirements: [
      { id: 'g2-r1', name: 'UB Student ID Card or Admission Letter', isMandatory: true },
      { id: 'g2-r2', name: 'Medical Booklet fee (5,000 FCFA)', isMandatory: true },
      { id: 'g2-r3', name: '2 Passport-size photographs', isMandatory: true },
    ],
  },
  {
    id: 'guide-3',
    title: 'UB Tuition Fee Payment & Automated Portal Reconciliation',
    slug: 'ub-tuition-fee-payment-portal-reconciliation',
    category: 'FEES',
    summary:
      'Learn how to generate bank payment codes, deposit installments without penalties, and resolve unverified payments on the student portal.',
    isPublished: true,
    views: 1845,
    steps: [
      {
        id: 'g3-s1',
        stepNumber: 1,
        title: 'Generate Payment Voucher on Student Portal',
        description:
          'Navigate to the Fees tab on the UB portal. Select Installment 1 or 2, verify your matricule and academic session, and click "Print Payment Voucher".',
        locationTip: 'UB Portal (https://ubuea.cm/portal)',
      },
      {
        id: 'g3-s2',
        stepNumber: 2,
        title: 'Deposit Funds at Certified Banking Partner',
        description:
          'Present the voucher to the teller at CamCCUL, Express Union, or NFC Bank. Verify that the receipt bears your exact matricule and full legal names.',
        locationTip: 'Any accredited UB Bank Branch in Molyko / Buea',
      },
      {
        id: 'g3-s3',
        stepNumber: 3,
        title: 'Automated Synchronization & Receipt Printing',
        description:
          'Allow 2 to 6 hours for automatic banking reconciliation. Log back into the portal to download your official UB Electronic Payment Receipt.',
        locationTip: 'Student Portal Dashboard',
      },
      {
        id: 'g3-s4',
        stepNumber: 4,
        title: 'Physical Accounting Clearance (For Discrepancies)',
        description:
          'If your payment is unreflected after 24 hours, take your original bank stamped receipt to the Bursar Office for immediate manual validation.',
        locationTip: 'Central Administration Building, Finance Division, Room 14',
      },
    ],
    requirements: [
      { id: 'g3-r1', name: 'Official Matricule Number', isMandatory: true },
      { id: 'g3-r2', name: 'Tuition Fee amount (50,000 FCFA per academic year for Cameroonians)', isMandatory: true },
      { id: 'g3-r3', name: 'Original Bank Deposit Slip', isMandatory: true },
    ],
  },
  {
    id: 'guide-4',
    title: 'ICT Professional Certification Enrollment & Lab Access',
    slug: 'ict-professional-certification-enrollment-lab-access',
    category: 'OTHER',
    summary:
      'Enrollment guidelines for Cisco CCNA, Cybersecurity, Database Administration, and Data Analysis tracks organized at the UB IT Centre.',
    establishmentId: estByShort['ICT-CERT'].id,
    establishment: pickEstSummary('ICT-CERT'),
    departmentId: 82,
    department: { id: 82, name: 'Cisco Network Academy (CCNA Routing & Switching, IT Essentials)' },
    programmeId: 6,
    programme: { id: 6, name: 'Cisco Certified Network Associate (CCNA) & IT Essentials', code: 'CERT-CCNA' },
    isPublished: true,
    views: 1290,
    steps: [
      {
        id: 'g4-s1',
        stepNumber: 1,
        title: 'Select Specialization Track & Register at IT Centre',
        description:
          'Choose your desired track (Cisco CCNA, Cybersecurity, Data Analysis, or Database Administration). Complete registration form at IT Centre Front Desk.',
        locationTip: 'UB IT Centre Reception, Ground Floor',
      },
      {
        id: 'g4-s2',
        stepNumber: 2,
        title: 'Pay Certification Training Fees at Financial Desk',
        description:
          'Pay the subsidized student training fee at the IT Centre finance counter and receive your official registration receipt and Student Training ID.',
        locationTip: 'IT Centre Finance Window, Room 03',
      },
      {
        id: 'g4-s3',
        stepNumber: 3,
        title: 'Cisco NetAcad / Lab Portal Account Provisioning',
        description:
          'Receive your Cisco NetAcad or lab cloud portal credentials via email. Verify access to interactive lab simulations and packet tracer modules.',
        locationTip: 'Online & IT Centre Network Simulation Lab 2',
      },
      {
        id: 'g4-s4',
        stepNumber: 4,
        title: 'Attend Practical Bootcamps & Complete Final Certification Exam',
        description:
          'Participate in hands-on weekend or evening lab sessions. Sit for the proctored certification exam to earn your globally recognized credential.',
        locationTip: 'IT Centre Advanced Certification Exam Hall',
      },
    ],
    requirements: [
      { id: 'g4-r1', name: 'UB Matricule or Student Identification Card', isMandatory: true },
      { id: 'g4-r2', name: 'Certification Course Fee Receipt', isMandatory: true },
      { id: 'g4-r3', name: 'Valid personal email address for NetAcad enrollment', isMandatory: true },
    ],
  },
  {
    id: 'guide-5',
    title: 'Biometric Student ID Card Processing & Collection',
    slug: 'biometric-student-id-card-processing',
    category: 'ID_CARD',
    summary:
      'Full protocol for enrollment in the University biometric system, fingerprint capture, and smart card collection.',
    isPublished: true,
    views: 1120,
    steps: [
      {
        id: 'g5-s1',
        stepNumber: 1,
        title: 'Complete Biometric Bio-data Form Online',
        description:
          'Update your student bio-data profile with verified contact details, blood group, and emergency guardian information.',
        locationTip: 'UB Portal > Profile Settings',
      },
      {
        id: 'g5-s2',
        stepNumber: 2,
        title: 'Physical Biometrics Enrollment & Photo Capture',
        description:
          'Present your Form B and tuition receipt at the IT Centre Capture Station. A staff member will capture digital fingerprints, facial portrait, and electronic signature.',
        locationTip: 'IT Centre Annex, Ground Floor Room 02',
      },
      {
        id: 'g5-s3',
        stepNumber: 3,
        title: 'Card Production Notice & Collection Schedule',
        description:
          'Monitor your student portal or departmental notice board for the batch distribution timetable. Collect your laminated biometric smart card upon presentation of your national CNI or passport.',
        locationTip: 'Departmental Secretariat or IT Centre Distribution Desk',
      },
    ],
    requirements: [
      { id: 'g5-r1', name: 'Endorsed Form B for Current Academic Year', isMandatory: true },
      { id: 'g5-r2', name: 'Tuition Fee Payment Receipt', isMandatory: true },
      { id: 'g5-r3', name: 'National Identity Card (CNI) or Valid Passport', isMandatory: true },
    ],
  },
  {
    id: 'guide-6',
    title: 'Final Year Graduation & Academic Transcript Clearance Workflow',
    slug: 'final-year-graduation-academic-transcript-clearance',
    category: 'CLEARANCE',
    summary:
      'Comprehensive multi-departmental clearance protocol required to obtain degree attestations, official transcripts, and graduation gown rental.',
    isPublished: true,
    views: 750,
    steps: [
      {
        id: 'g6-s1',
        stepNumber: 1,
        title: 'Obtain General Clearance Booklet (Form C)',
        description: 'Purchase and collect the official clearance booklet from the Chancellery Academic Affairs window.',
        locationTip: 'Chancellery Building, Ground Floor, Academic Records Wing',
      },
      {
        id: 'g6-s2',
        stepNumber: 2,
        title: 'University Main Library Clearance',
        description:
          'Present the clearance booklet at the circulation desk. Confirm all loaned reference textbooks and thesis materials have been returned without overdue fines.',
        locationTip: 'UB Main Library, First Floor Circulation Desk',
      },
      {
        id: 'g6-s3',
        stepNumber: 3,
        title: 'Departmental Head & Laboratory Clearance',
        description:
          'Obtain sign-offs from laboratory managers and the Departmental HOD confirming thesis deposit and lab inventory return.',
        locationTip: 'Department Secretariat',
      },
      {
        id: 'g6-s4',
        stepNumber: 4,
        title: 'Dean of Faculty Clearance & Approval',
        description:
          'Submit your completed booklet for the Faculty Dean seal and signature verifying successful completion of all required credit benchmarks.',
        locationTip: "Dean's Secretariat",
      },
      {
        id: 'g6-s5',
        stepNumber: 5,
        title: 'Central Bursar Financial Audit',
        description:
          'The Bursary checks all years of tuition payments to ensure zero financial liabilities before endorsing the final certificate release.',
        locationTip: 'Bursary Division, Central Administration Block',
      },
    ],
    requirements: [
      { id: 'g6-r1', name: 'Original Clearance Booklet (Form C)', isMandatory: true },
      { id: 'g6-r2', name: 'UB Library User Card', isMandatory: true },
      { id: 'g6-r3', name: 'All Previous Tuition Payment Receipts', isMandatory: true },
      { id: 'g6-r4', name: 'Hardbound Copy of Approved Final Year Project Thesis', isMandatory: true },
    ],
  },
  {
    id: 'guide-7',
    title: 'University of Buea – Complete Academic Structure: Faculties, Colleges & Schools',
    slug: 'ub-complete-academic-structure-faculties-colleges-schools',
    category: 'OTHER',
    summary:
      'A comprehensive directory of all UB academic establishments — 8 Faculties headed by Deans, 4 Colleges & Schools headed by Directors, and specialized ICT Certification programs — with their constituent departments and divisions.',
    isPublished: true,
    views: 2100,
    steps: [
      {
        id: 'g7-s1',
        stepNumber: 1,
        title: 'Faculty of Arts (FA)',
        description:
          'Headed by a Dean. Departments: English and Cultural Studies (ENG) | French | History and African Civilization (HIS) | Linguistics (LIN) | Performing and Visual Arts (PVA) | Bilingual and Communication Studies.',
        locationTip: 'Faculty of Arts Complex, South Campus, University of Buea',
      },
      {
        id: 'g7-s2',
        stepNumber: 2,
        title: 'Faculty of Science (FS)',
        description:
          'Headed by a Dean. Departments: Animal Biology (ZAP) | Biochemistry and Molecular Biology (BMB) | Chemistry (CHM) | Computer Science (CSC) | Environmental Science (ENV) | Geology (GLY) | Mathematics (MAT) | Microbiology and Parasitology (MBP) | Physics | Plant Science.',
        locationTip: 'Science Quadrangle & Laboratory Buildings, University of Buea',
      },
      {
        id: 'g7-s3',
        stepNumber: 3,
        title: 'Faculty of Social and Management Sciences (FSMS)',
        description:
          'Headed by a Dean. Departments: Accounting | Banking and Finance (BNF) | Economics / Economics and Management (ECN) | Geography (GEO) | Journalism and Mass Communication (JMC) | Management (MGT) | Sociology and Anthropology (SOC-ANT) | Women and Gender Studies (WGS).',
        locationTip: 'FSMS Administrative Building, Central Campus',
      },
      {
        id: 'g7-s4',
        stepNumber: 4,
        title: 'Faculty of Laws and Political Science (FLPS)',
        description:
          'Headed by a Dean. Departments: Business Law (BUL) | English Law (LAW) | French Private Law / Civil Law (FLP) | International Relations and Conflict Resolution (IRC) | Political Science and Comparative Politics (POS) | Public Law and Public Administration (PUL-PUA).',
        locationTip: 'Faculty of Law Complex & Moot Court, Main Campus',
      },
      {
        id: 'g7-s5',
        stepNumber: 5,
        title: 'Faculty of Education (FED)',
        description:
          'Headed by a Dean. Departments: Curriculum Studies and Teaching (CST) | Educational Foundations and Administration (EFA) | Educational Psychology (EPY) | Library, Archival and Information Sciences (LSE).',
        locationTip: 'Faculty of Education Quadrangle, South Campus',
      },
      {
        id: 'g7-s6',
        stepNumber: 6,
        title: 'Faculty of Health Sciences (FHS)',
        description:
          'Headed by a Dean. Departments: Biomedical Sciences | Internal Medicine and Paediatrics | Medical Laboratory Sciences | Nursing (and Midwifery) | Obstetrics and Gynaecology | Public Health and Hygiene | Surgery and Specialties.',
        locationTip: 'FHS Complex, University of Buea Main Campus',
      },
      {
        id: 'g7-s7',
        stepNumber: 7,
        title: 'Faculty of Engineering and Technology (FET)',
        description:
          'Headed by a Dean. Departments: Civil and Architectural Engineering | Computer Engineering | Electrical and Electronic Engineering | Mechanical and Industrial Engineering.',
        locationTip: 'FET Complex, Upper Campus, University of Buea',
      },
      {
        id: 'g7-s8',
        stepNumber: 8,
        title: 'Faculty of Agriculture and Veterinary Medicine (FAVM)',
        description:
          'Headed by a Dean. Departments: Agricultural Economics and Agribusiness (AEB) | Agricultural Extension and Rural Development (AERD) | Agronomic and Applied Molecular Sciences (AAMS) | Animal Science (ANS) | Fisheries and Aquatic Resources Management (FAREM) | Food Science and Technology (FST) | Forestry and Wildlife (FOR) | Veterinary Medicine (VM).',
        locationTip: 'FAVM Agro-Tech Hub & Research Farms, Lower Campus',
      },
      {
        id: 'g7-s9',
        stepNumber: 9,
        title: 'Advanced School of Translators and Interpreters (ASTI)',
        description:
          'Headed by a Director. Divisions: Division I – Translation | Division II – Interpretation | Division III – Bilingual Communication & Intercultural Studies.',
        locationTip: 'ASTI Ultra-Modern Complex, Central Campus',
      },
      {
        id: 'g7-s10',
        stepNumber: 10,
        title: 'College of Technology (COT)',
        description:
          'Headed by a Director. Departments: Computer Engineering | Electrical and Electronic Engineering | Mechanical Engineering | Renewable Engineering.',
        locationTip: 'COT Technology Complex, East Wing, University of Buea',
      },
      {
        id: 'g7-s11',
        stepNumber: 11,
        title: "Higher Technical Teachers' Training College (HTTTC – Kumba Campus)",
        description:
          'Headed by a Director. 14 specialized technical and vocational teacher education departments including Administrative Techniques, Agriculture, Civil Engineering & Forestry, Computer Sciences, Electrical & Power Engineering, Guidance Counselling, Law, Management Sciences, Mechanical Engineering, Renewable Energy, Science of Education, Social Economy, Topography & Real Estate, and Tourism & Hospitality.',
        locationTip: 'HTTTC Campus, Kumba, South West Region',
      },
      {
        id: 'g7-s12',
        stepNumber: 12,
        title: "Higher Teachers' Training College (HTTC – Buea Campus)",
        description:
          'Headed by a Director. General teacher education college preparing educators in Science & Mathematics, Languages & Literatures, Social Sciences & Humanities, and Educational Leadership.',
        locationTip: 'HTTC Complex, Main Campus, Buea',
      },
      {
        id: 'g7-s13',
        stepNumber: 13,
        title: 'ICT Certification Programs (UB IT Centre)',
        description:
          'Industry-standard certification tracks: Database Administration | Data Analysis | Cybersecurity | Cisco Network Academy (CCNA Routing & Switching, IT Essentials).',
        locationTip: 'UB Information Technology Centre (ITC), Central Library Annex',
      },
    ],
    requirements: [
      { id: 'g7-r1', name: 'Valid UB Student ID or Admission Letter (to access Faculty offices)', isMandatory: true },
      { id: 'g7-r2', name: 'UB Academic Prospectus for your enrolled Faculty / College', isMandatory: true },
      { id: 'g7-r3', name: 'Departmental Course Handbook (available at Faculty Secretariat)', isMandatory: false },
    ],
  },
].map((g) => ({
  ...g,
  _count: {
    steps: g.steps.length,
    requirements: g.requirements.length,
  },
}));

export const UB_ANNOUNCEMENTS_DATA = [
  {
    id: 'ann-1',
    title: 'Deadline for First-Semester Form B Endorsement Extended',
    content:
      'The Vice-Chancellor has graciously authorized a 1-week extension for course registration and Form B submission across all Faculties and Colleges. Students are urged to finalize adviser signatures promptly.',
    isUrgent: true,
    createdAt: '2026-11-20T09:00:00Z',
  },
  {
    id: 'ann-2',
    title: 'Registration Open for Cisco CCNA and Cybersecurity Certification Tracks',
    content:
      'The UB IT Centre announces the commencement of registration for the 2026 Cisco Certified Network Associate (CCNA), Database Administration, and Cybersecurity professional certification programs.',
    isUrgent: false,
    createdAt: '2026-11-18T10:00:00Z',
  },
  {
    id: 'ann-3',
    title: 'Biometric Smart Card Distribution for Level 200 and Level 300 Students',
    content:
      'Biometric Student ID cards for students enrolled in FET, COT, FHS, FS, and FAVM are now available for pickup at the IT Centre from 8:30 AM to 3:30 PM daily.',
    isUrgent: false,
    createdAt: '2026-11-15T08:30:00Z',
  },
];

export const UB_IMPORTANT_DATES_DATA = [
  {
    id: 'date-1',
    title: '32nd University of Buea Matriculation Ceremony',
    eventDate: '2026-11-28T09:00:00Z',
    description:
      'Official solemn assembly for all newly admitted undergraduate and postgraduate students at the Herbert N. Endeley Amphitheater.',
  },
  {
    id: 'date-2',
    title: 'Semester I Continuous Assessments (CA) Window',
    eventDate: '2026-12-14T08:00:00Z',
    description:
      'Faculty-wide midterm examinations and practical assessments representing 30% of final semester marks.',
  },
  {
    id: 'date-3',
    title: 'Christmas & New Year Academic Recess',
    eventDate: '2026-12-22T16:00:00Z',
    description:
      'Campus closes for the end-of-year holidays. Administrative offices resume operations on January 5th.',
  },
  {
    id: 'date-4',
    title: 'First Semester Final Examinations Commencement',
    eventDate: '2027-01-18T08:00:00Z',
    description: 'Commencement of 70% final written examinations for all undergraduate degree programmes.',
  },
];

export const UB_FAQS_DATA = [
  {
    id: 'faq-1',
    question: 'How do I resolve a missing course on my online Form B registration?',
    answer:
      'If an elective or prerequisite course does not appear on your portal, contact your Departmental Course Coordinator immediately with your matricule and course code. They will assign the course code to your student profile via the faculty portal backend.',
  },
  {
    id: 'faq-2',
    question: 'Which banks are authorized for University of Buea tuition fee payment?',
    answer:
      'Tuition fees must ONLY be deposited at authorized partner banks: CamCCUL (Buea branches), Express Union, and NFC Bank. Always verify that your exact matricule is printed on the bank receipt.',
  },
  {
    id: 'faq-3',
    question: 'Can I enroll in Cisco or Cybersecurity certification while pursuing a degree?',
    answer:
      'Yes! UB ICT certification tracks (Cisco CCNA, Cybersecurity, Database Administration, and Data Analysis) run evening and weekend laboratory sessions designed specifically for full-time students at subsidized rates.',
  },
  {
    id: 'faq-4',
    question: 'What is the consequence of not completing the annual medical examination?',
    answer:
      'Medical clearance is a mandatory prerequisite for course examination eligibility and ID card issuance. Students without signed medical clearance will be flagged on the portal and prevented from accessing final examination halls.',
  },
];

export { UB_ESTABLISHMENTS_DATA, UB_DEPARTMENTS_DATA };
