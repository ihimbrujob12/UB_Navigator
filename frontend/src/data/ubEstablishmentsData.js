/**
 * Official University of Buea (UB) Academic Structure Dataset
 * Based on University of Buea 30th Anniversary Gazette & Academic Charters
 * 
 * Includes:
 * 1. 8 Faculties (Headed by Deans)
 * 2. 4 Colleges & Schools (Headed by Directors)
 * 3. ICT Certification Academy & Programs (IT Centre)
 * 
 * Total: 13 Campus Establishments & 82 Academic Departments/Divisions
 */

export const UB_ESTABLISHMENTS_DATA = [
  // =========================================================================
  // 1. FACULTIES (HEADED BY DEANS)
  // =========================================================================
  {
    id: 1,
    name: 'Faculty of Arts',
    shortName: 'FA',
    category: 'FACULTY',
    leadership: 'Headed by Dean',
    headTitle: 'Dean',
    description:
      'Preserving African cultural heritage, linguistics, and literature through creative arts, history, and bilingual communication.',
    location: 'Faculty of Arts Complex, South Campus, University of Buea',
    image:
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB 30th Anniversary Magazine p.12, 26', url: 'https://ubuea.cm/wp-content/uploads/2023/07/30th-Anniversary-Magazine-1.pdf#page=26' }
    ],
    _count: { departments: 6, guides: 5 },
    departments: [
      { id: 1, code: 'ENG', name: 'English and Cultural Studies (ENG)' },
      { id: 2, code: 'FRE', name: 'French' },
      { id: 3, code: 'HIS', name: 'History and African Civilization (HIS)' },
      { id: 4, code: 'LIN', name: 'Linguistics (LIN)' },
      { id: 5, code: 'PVA', name: 'Performing and Visual Arts (PVA)' },
      { id: 6, code: 'BCS', name: 'Bilingual and Communication Studies' },
    ],
  },
  {
    id: 2,
    name: 'Faculty of Science',
    shortName: 'FS',
    category: 'FACULTY',
    leadership: 'Headed by Dean',
    headTitle: 'Dean',
    description:
      'Fostering excellence in foundational, applied, computational, and natural science research and discovery.',
    location: 'Science Quadrangle & Laboratory Buildings, University of Buea',
    image:
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB 30th Anniversary Magazine p.30', url: 'https://ubuea.cm/wp-content/uploads/2023/07/30th-Anniversary-Magazine-1.pdf#page=30' }
    ],
    _count: { departments: 10, guides: 7 },
    departments: [
      { id: 7, code: 'ZAP', name: 'Animal Biology (ZAP)' },
      { id: 8, code: 'BMB', name: 'Biochemistry and Molecular Biology (BMB)' },
      { id: 9, code: 'CHM', name: 'Chemistry (CHM)' },
      { id: 10, code: 'CSC', name: 'Computer Science (CSC)' },
      { id: 11, code: 'ENV', name: 'Environmental Science (ENV)' },
      { id: 12, code: 'GLY', name: 'Geology (GLY)' },
      { id: 13, code: 'MAT', name: 'Mathematics (MAT)' },
      { id: 14, code: 'MBP', name: 'Microbiology and Parasitology (MBP)' },
      { id: 15, code: 'PHY', name: 'Physics' },
      { id: 16, code: 'PLS', name: 'Plant Science' },
    ],
  },
  {
    id: 3,
    name: 'Faculty of Social and Management Sciences',
    shortName: 'FSMS',
    category: 'FACULTY',
    leadership: 'Headed by Dean',
    headTitle: 'Dean',
    description:
      'Educating ethical managers, accountants, economists, journalists, and social policy analysts for global leadership.',
    location: 'FSMS Administrative Building, Central Campus',
    image:
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB 30th Anniversary Magazine p.28', url: 'https://ubuea.cm/wp-content/uploads/2023/07/30th-Anniversary-Magazine-1.pdf#page=28' }
    ],
    _count: { departments: 8, guides: 6 },
    departments: [
      { id: 17, code: 'ACC', name: 'Accounting' },
      { id: 18, code: 'BNF', name: 'Banking and Finance (BNF)' },
      { id: 19, code: 'ECN', name: 'Economics / Economics and Management (ECN)' },
      { id: 20, code: 'GEO', name: 'Geography (GEO)' },
      { id: 21, code: 'JMC', name: 'Journalism and Mass Communication (JMC)' },
      { id: 22, code: 'MGT', name: 'Management (MGT)' },
      { id: 23, code: 'SOC-ANT', name: 'Sociology and Anthropology (SOC-ANT)' },
      { id: 24, code: 'WGS', name: 'Women and Gender Studies (WGS)' },
    ],
  },
  {
    id: 4,
    name: 'Faculty of Laws and Political Science',
    shortName: 'FLPS',
    category: 'FACULTY',
    leadership: 'Headed by Dean',
    headTitle: 'Dean',
    description:
      'Promoting justice, constitutional governance, business law, international relations, and public administration.',
    location: 'Faculty of Law Complex & Moot Court, Main Campus',
    image:
      'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB 30th Anniversary Magazine p.30', url: 'https://ubuea.cm/wp-content/uploads/2023/07/30th-Anniversary-Magazine-1.pdf#page=30' }
    ],
    _count: { departments: 6, guides: 4 },
    departments: [
      { id: 25, code: 'BUL', name: 'Business Law (BUL)' },
      { id: 26, code: 'LAW', name: 'English Law (LAW)' },
      { id: 27, code: 'FLP', name: 'French Private Law / Civil Law (FLP)' },
      { id: 28, code: 'IRC', name: 'International Relations and Conflict Resolution (IRC)' },
      { id: 29, code: 'POS', name: 'Political Science and Comparative Politics (POS)' },
      { id: 30, code: 'PUL-PUA', name: 'Public Law and Public Administration (PUL-PUA)' },
    ],
  },
  {
    id: 5,
    name: 'Faculty of Education',
    shortName: 'FED',
    category: 'FACULTY',
    leadership: 'Headed by Dean',
    headTitle: 'Dean',
    description:
      'Shaping future pedagogical leaders, educational psychologists, curriculum designers, and information specialists.',
    location: 'Faculty of Education Quadrangle, South Campus',
    image:
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB 30th Anniversary Magazine p.26', url: 'https://ubuea.cm/wp-content/uploads/2023/07/30th-Anniversary-Magazine-1.pdf#page=26' }
    ],
    _count: { departments: 4, guides: 4 },
    departments: [
      { id: 31, code: 'CST', name: 'Curriculum Studies and Teaching (CST)' },
      { id: 32, code: 'EFA', name: 'Educational Foundations and Administration (EFA)' },
      { id: 33, code: 'EPY', name: 'Educational Psychology (EPY)' },
      { id: 34, code: 'LSE', name: 'Library, Archival and Information Sciences (LSE)' },
    ],
  },
  {
    id: 6,
    name: 'Faculty of Health Sciences',
    shortName: 'FHS',
    category: 'FACULTY',
    leadership: 'Headed by Dean',
    headTitle: 'Dean',
    description:
      'Training exemplary medical doctors, nurses, midwives, laboratory scientists, and public health practitioners.',
    location: 'FHS Complex, University of Buea Main Campus',
    image:
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB 30th Anniversary Magazine p.30', url: 'https://ubuea.cm/wp-content/uploads/2023/07/30th-Anniversary-Magazine-1.pdf#page=30' },
      { title: 'Call for Application UB', url: 'https://www.ubuea.cm/wp-content/uploads/2020/03/Call_for_Application_UB.pdf#page=3' }
    ],
    _count: { departments: 7, guides: 6 },
    departments: [
      { id: 35, code: 'BMS', name: 'Biomedical Sciences' },
      { id: 36, code: 'IMP', name: 'Internal Medicine and Paediatrics' },
      { id: 37, code: 'MLS', name: 'Medical Laboratory Sciences' },
      { id: 38, code: 'NUR', name: 'Nursing (and Midwifery)' },
      { id: 39, code: 'OBG', name: 'Obstetrics and Gynaecology' },
      { id: 40, code: 'PHH', name: 'Public Health and Hygiene' },
      { id: 41, code: 'SUR', name: 'Surgery and Specialties' },
    ],
  },
  {
    id: 7,
    name: 'Faculty of Engineering and Technology',
    shortName: 'FET',
    category: 'FACULTY',
    leadership: 'Headed by Dean',
    headTitle: 'Dean',
    description:
      'Pioneering world-class engineering, computing, electronics, and applied technology education in Central Africa.',
    location: 'FET Complex, Upper Campus, University of Buea',
    image:
      'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB 30th Anniversary Magazine p.30', url: 'https://ubuea.cm/wp-content/uploads/2023/07/30th-Anniversary-Magazine-1.pdf#page=30' }
    ],
    _count: { departments: 4, guides: 8 },
    departments: [
      { id: 42, code: 'CAE', name: 'Civil and Architectural Engineering' },
      { id: 43, code: 'CEN', name: 'Computer Engineering' },
      { id: 44, code: 'EEE', name: 'Electrical and Electronic Engineering' },
      { id: 45, code: 'MIE', name: 'Mechanical and Industrial Engineering' },
    ],
  },
  {
    id: 8,
    name: 'Faculty of Agriculture and Veterinary Medicine',
    shortName: 'FAVM',
    category: 'FACULTY',
    leadership: 'Headed by Dean',
    headTitle: 'Dean',
    description:
      'Leading innovations in agribusiness, animal health, veterinary medicine, forestry, wildlife, and food security.',
    location: 'FAVM Agro-Tech Hub & Research Farms, Lower Campus',
    image:
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB 30th Anniversary Magazine p.28', url: 'https://ubuea.cm/wp-content/uploads/2023/07/30th-Anniversary-Magazine-1.pdf#page=28' }
    ],
    _count: { departments: 8, guides: 4 },
    departments: [
      { id: 46, code: 'AEB', name: 'Agricultural Economics and Agribusiness (AEB)' },
      { id: 47, code: 'AERD', name: 'Agricultural Extension and Rural Development (AERD)' },
      { id: 48, code: 'AAMS', name: 'Agronomic and Applied Molecular Sciences (AAMS)' },
      { id: 49, code: 'ANS', name: 'Animal Science (ANS)' },
      { id: 50, code: 'FAREM', name: 'Fisheries and Aquatic Resources Management (FAREM)' },
      { id: 51, code: 'FST', name: 'Food Science and Technology (FST)' },
      { id: 52, code: 'FOR', name: 'Forestry and Wildlife (FOR)' },
      { id: 53, code: 'VM', name: 'Veterinary Medicine (VM)' },
    ],
  },

  // =========================================================================
  // 2. COLLEGES & SCHOOLS (HEADED BY DIRECTORS)
  // =========================================================================
  {
    id: 9,
    name: 'Advanced School of Translators and Interpreters',
    shortName: 'ASTI',
    category: 'COLLEGE',
    leadership: 'Headed by Director',
    headTitle: 'Director',
    description:
      'Premier bilingual institution in Africa for top-tier conference interpretation, translation, and intercultural studies.',
    location: 'ASTI Ultra-Modern Complex, Central Campus',
    image:
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'ASTI Official Portal', url: 'https://asti.ubuea.cm/' }
    ],
    _count: { departments: 3, guides: 3 },
    departments: [
      { id: 54, code: 'ASTI-DIV1', name: 'Division I – Translation (Translation and Translation Studies)' },
      { id: 55, code: 'ASTI-DIV2', name: 'Division II – Interpretation (Interpretation and Interpreting Studies)' },
      { id: 56, code: 'ASTI-DIV3', name: 'Division III – Bilingual Communication & Intercultural Studies (includes Bilingual Terminology/Lexicography and General Studies)' },
    ],
  },
  {
    id: 10,
    name: 'College of Technology',
    shortName: 'COT',
    category: 'COLLEGE',
    leadership: 'Headed by Director',
    headTitle: 'Director',
    description:
      'Hands-on practical technological engineering, renewable energy, and applied industrial computing.',
    location: 'COT Technology Complex, East Wing, University of Buea',
    image:
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'COT Official Portal', url: 'https://cot.ubuea.cm/' }
    ],
    _count: { departments: 4, guides: 6 },
    departments: [
      { id: 57, code: 'COT-CE', name: 'Computer Engineering' },
      { id: 58, code: 'COT-EE', name: 'Electrical and Electronic Engineering' },
      { id: 59, code: 'COT-ME', name: 'Mechanical Engineering' },
      { id: 60, code: 'COT-RE', name: 'Renewable Engineering' },
    ],
  },
  {
    id: 11,
    name: "Higher Technical Teachers' Training College",
    shortName: 'HTTTC',
    category: 'COLLEGE',
    leadership: 'Headed by Director (Kumba Campus)',
    headTitle: 'Director',
    description:
      'Specialized technical and vocational teacher education institution equipping educators across 14 technical disciplines.',
    location: 'HTTTC Campus, Kumba, South West Region',
    image:
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'HTTTC Kumba Portal', url: 'https://htttckumba.ubuea.cm/' }
    ],
    _count: { departments: 14, guides: 4 },
    departments: [
      { id: 61, code: 'HTTTC-ADM', name: 'Administrative Techniques (Information Management & Communication)' },
      { id: 62, code: 'HTTTC-AGR', name: 'Agriculture' },
      { id: 63, code: 'HTTTC-CEF', name: 'Civil Engineering and Forestry Techniques (Building & Public Works, Woodwork, Forestry Exploitation)' },
      { id: 64, code: 'HTTTC-CS', name: 'Computer Sciences (Industrial Computing, ICT)' },
      { id: 65, code: 'HTTTC-EPE', name: 'Electrical and Power Engineering (Electronics, Electrotechnics)' },
      { id: 66, code: 'HTTTC-GC', name: 'Guidance Counselling' },
      { id: 67, code: 'HTTTC-LAW', name: 'Law' },
      { id: 68, code: 'HTTTC-MS', name: 'Management Sciences (Accountancy, Management, Marketing)' },
      { id: 69, code: 'HTTTC-ME', name: 'Mechanical Engineering (Mechanical Design, Mechanical Manufacturing, Automobile Mechanics)' },
      { id: 70, code: 'HTTTC-RE', name: 'Renewable Energy' },
      { id: 71, code: 'HTTTC-SE', name: 'Science of Education' },
      { id: 72, code: 'HTTTC-SEFM', name: 'Social Economy and Family Management (Home Economics, Fashion Clothing & Textile)' },
      { id: 73, code: 'HTTTC-TREM', name: 'Topography and Real Estate Management' },
      { id: 74, code: 'HTTTC-THM', name: 'Tourism and Hospitality Management (Tourism, Hotel Management)' },
    ],
  },
  {
    id: 12,
    name: "Higher Teachers' Training College",
    shortName: 'HTTC',
    category: 'COLLEGE',
    leadership: 'Headed by Director (Buea Campus)',
    headTitle: 'Director',
    description:
      'Premier general teacher education college preparing high-caliber secondary educators in sciences, languages, and humanities.',
    location: 'HTTC Complex, Main Campus, Buea',
    image:
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB HTTC Information', url: 'https://ubuea.cm/' }
    ],
    _count: { departments: 4, guides: 3 },
    departments: [
      { id: 75, code: 'HTTC-SME', name: 'Science and Mathematics Education' },
      { id: 76, code: 'HTTC-LLE', name: 'Languages and Literatures Education' },
      { id: 77, code: 'HTTC-SSHE', name: 'Social Sciences and Humanities Education' },
      { id: 78, code: 'HTTC-FEL', name: 'Foundations and Educational Leadership' },
    ],
  },

  // =========================================================================
  // 3. ICT CERTIFICATION PROGRAMS & ACADEMY
  // =========================================================================
  {
    id: 13,
    name: 'UB IT Centre & ICT Certification Academy',
    shortName: 'ICT-CERT',
    category: 'ICT',
    leadership: 'Director of IT Centre',
    headTitle: 'IT Director',
    description:
      'Professional industry-standard certifications in Database Administration, Data Analysis, Cybersecurity, and Cisco Networking.',
    location: 'UB Information Technology Centre (ITC), Central Library Annex',
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1000&q=80',
    citations: [
      { title: 'UB IT Centre Official', url: 'https://itcentre.ubuea.cm/' }
    ],
    _count: { departments: 4, guides: 4 },
    departments: [
      { id: 79, code: 'ICT-DBA', name: 'Database Administration' },
      { id: 80, code: 'ICT-DA', name: 'Data Analysis' },
      { id: 81, code: 'ICT-SEC', name: 'Cybersecurity' },
      { id: 82, code: 'ICT-CISCO', name: 'Cisco Network Academy (CCNA Routing & Switching, IT Essentials)' },
    ],
  },
];

// Flatted list of all 82 departments
export const UB_DEPARTMENTS_DATA = UB_ESTABLISHMENTS_DATA.flatMap((est) =>
  est.departments.map((dept) => ({
    id: dept.id,
    name: dept.name,
    code: dept.code,
    establishmentId: est.id,
    establishment: {
      id: est.id,
      name: est.name,
      shortName: est.shortName,
      location: est.location,
    },
  }))
);

// Helper to determine category
export const getEstCategory = (est) => {
  const shortName = typeof est === 'string' ? est : est?.shortName || '';
  if (shortName === 'ICT-CERT') return 'ICT';
  if (['COT', 'ASTI', 'HTTTC', 'HTTC'].includes(shortName)) return 'COLLEGE';
  return 'FACULTY';
};
