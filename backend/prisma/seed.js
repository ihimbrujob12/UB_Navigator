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

  console.log('--- Seeding Establishments ---');
  const fet = await prisma.establishment.create({
    data: {
      name: 'Faculty of Engineering and Technology',
      shortName: 'FET',
      description: 'Pioneering world-class engineering, computing, and applied technology education in Central Africa.',
      location: 'FET Complex, Upper Campus, University of Buea',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    },
  });

  const fhs = await prisma.establishment.create({
    data: {
      name: 'Faculty of Health Sciences',
      shortName: 'FHS',
      description: 'Training exemplary medical doctors, nurses, and laboratory scientists serving global health.',
      location: 'FHS Complex, Main Campus, University of Buea',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    },
  });

  const fs = await prisma.establishment.create({
    data: {
      name: 'Faculty of Science',
      shortName: 'FS',
      description: 'Fostering excellence in foundational and applied scientific research, discovery, and computation.',
      location: 'Faculty of Science Buildings, Science Quadrangle',
      image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
    },
  });

  const fe = await prisma.establishment.create({
    data: {
      name: 'Faculty of Education',
      shortName: 'FE',
      description: 'Shaping future pedagogical leaders, educational psychologists, and curriculum designers.',
      location: 'Faculty of Education Quadrangle, South Campus',
      image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
    },
  });

  const cot = await prisma.establishment.create({
    data: {
      name: 'College of Technology',
      shortName: 'COT',
      description: 'Hands-on practical technological innovations, software engineering, and applied sciences.',
      location: 'COT Technology Hub, East Wing',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80',
    },
  });

  const asti = await prisma.establishment.create({
    data: {
      name: 'Advanced School of Translators and Interpreters',
      shortName: 'ASTI',
      description: 'Premier bilingual institution in Africa for top-tier conference translation and interpretation.',
      location: 'ASTI Modern Complex, Central Campus',
      image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80',
    },
  });

  console.log('--- Seeding Departments ---');
  const ceDept = await prisma.department.create({
    data: {
      name: 'Computer Engineering',
      establishmentId: fet.id,
    },
  });

  const eeDept = await prisma.department.create({
    data: {
      name: 'Electrical and Electronic Engineering',
      establishmentId: fet.id,
    },
  });

  const medDept = await prisma.department.create({
    data: {
      name: 'Medicine and Surgery',
      establishmentId: fhs.id,
    },
  });

  const nursingDept = await prisma.department.create({
    data: {
      name: 'Nursing',
      establishmentId: fhs.id,
    },
  });

  const csDept = await prisma.department.create({
    data: {
      name: 'Computer Science',
      establishmentId: fs.id,
    },
  });

  const seDept = await prisma.department.create({
    data: {
      name: 'Software Engineering',
      establishmentId: cot.id,
    },
  });

  console.log('--- Seeding Programmes ---');
  const bengCE = await prisma.programme.create({
    data: {
      name: 'Bachelor of Engineering in Computer Engineering',
      code: 'BENG-CE',
      duration: '4 Years',
      description: 'Comprehensive curriculum covering embedded hardware, computer networks, and scalable system software.',
      departmentId: ceDept.id,
    },
  });

  const bengEE = await prisma.programme.create({
    data: {
      name: 'Bachelor of Engineering in Electrical Engineering',
      code: 'BENG-EE',
      duration: '4 Years',
      description: 'Advanced study of power distribution, control systems, and electronics.',
      departmentId: eeDept.id,
    },
  });

  const bscCS = await prisma.programme.create({
    data: {
      name: 'Bachelor of Science in Computer Science',
      code: 'BSC-CS',
      duration: '3 Years',
      description: 'Algorithms, data structures, artificial intelligence, and database architectures.',
      departmentId: csDept.id,
    },
  });

  const mdMedicine = await prisma.programme.create({
    data: {
      name: 'Doctor of Medicine (M.D.)',
      code: 'MD-MED',
      duration: '7 Years',
      description: 'Clinical medicine, surgery, pharmacology, pathology, and hospital residency.',
      departmentId: medDept.id,
    },
  });

  const btechSE = await prisma.programme.create({
    data: {
      name: 'Bachelor of Technology in Software Engineering',
      code: 'BTECH-SE',
      duration: '3 Years',
      description: 'Enterprise web, mobile, DevOps, and cloud computing development workflows.',
      departmentId: seDept.id,
    },
  });

  console.log('--- Seeding Users ---');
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
      fullName: 'Achu Collins Ndifor',
      email: 'student@ub.cm',
      matricule: 'FE21A045',
      password: studentPassword,
      role: Role.STUDENT,
      isVerified: true,
      profilePic: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
      profile: {
        create: {
          establishmentId: fet.id,
          departmentId: ceDept.id,
          programmeId: bengCE.id,
          level: 300,
          phone: '+237 670 123 456',
        },
      },
    },
  });

  console.log('--- Seeding Guides ---');

  // Guide 1: First Year Registration
  const guide1 = await prisma.guide.create({
    data: {
      title: 'Complete First-Year Undergraduate Registration & Form B Guide',
      slug: 'first-year-undergraduate-registration-form-b',
      category: GuideCategory.REGISTRATION,
      summary: 'Essential walkthrough for newly admitted students: from tuition payment reconciliation to course selection, academic adviser signing, and final dossier submission.',
      establishmentId: fet.id,
      departmentId: ceDept.id,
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
            locationTip: 'UB IT Centre Cyber Wing or any personal computer with internet connection',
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
            locationTip: 'FET Block B, Level 1, Department of Computer Engineering Secretariat',
          },
          {
            stepNumber: 6,
            title: 'Deposit Physical Dossier at Faculty Secretariat',
            description: 'Submit two stamped copies of Form B alongside certified GCE results slips and birth certificate copy to the Faculty Academic Records desk for permanent archival.',
            locationTip: 'Dean Secretariat, FET Main Administrative Block, Room 102',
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

  // Guide 3: Tuition Fee Payment & Portal Reconciliation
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

  // Guide 4: Biometric Student ID Card
  const guide4 = await prisma.guide.create({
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

  // Guide 5: Graduation Clearance
  const guide5 = await prisma.guide.create({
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
            description: 'Obtain sign-offs from laboratory managers (FET/FS/COT) and the Departmental HOD confirming thesis deposit and lab inventory return.',
            locationTip: 'Department of Computer Engineering Secretariat',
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
            description: 'The Bursary checks all 3 or 4 years of tuition payments to ensure zero financial liabilities before endorsing the final certificate release.',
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

  // Seed progress for default student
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

  console.log('--- Seeding Announcements ---');
  await prisma.announcement.create({
    data: {
      title: 'Deadline for First-Semester Form B Endorsement Extended',
      content: 'The Vice-Chancellor has graciously authorized a 1-week extension for course registration and Form B submission. Students are urged to finalize adviser signatures promptly.',
      isUrgent: true,
    },
  });

  await prisma.announcement.create({
    data: {
      title: 'Biometric Smart Card Distribution for Level 200 Students',
      content: 'Biometric Student ID cards for students enrolled in FET, COT, and FHS are now available for pickup at the IT Centre from 8:30 AM to 3:30 PM daily.',
      isUrgent: false,
    },
  });

  await prisma.announcement.create({
    data: {
      title: 'Notice Regarding Medical Center Hours During Examinations',
      content: 'The University Health Centre will operate on 24-hour emergency standby throughout the upcoming Continuous Assessment tests and Semester I examination periods.',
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
      question: 'What is the consequence of not completing the annual medical examination?',
      answer: 'Medical clearance is a mandatory prerequisite for course examination eligibility and ID card issuance. Students without signed medical clearance will be flagged on the portal and prevented from accessing final examination halls.',
    },
  });

  await prisma.faq.create({
    data: {
      question: 'Where can I collect my printed UB Student Identity Card?',
      answer: 'Student ID cards are distributed through your Departmental Secretariat or at the IT Centre Distribution Counter once SMS/portal notification is received.',
    },
  });

  console.log('--- Seed completed successfully! ---');
}

main()
  .catch((e) => {
    console.error('Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
