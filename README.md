# UB Student Navigator (University of Buea)
> **"The Place To Be"** — The complete digital academic & administrative roadmap for students of the University of Buea.

UB Student Navigator is a production-grade full-stack web application designed to guide undergraduate, professional, and postgraduate students through every university process — from admission confirmation and Form B course registration to medical fitness clearance, tuition fee bank reconciliation, biometric ID card enrollment, and final graduation clearance.

---

## Tech Stack (Option A - No PHP)

### Frontend
- **Framework**: [React.js](https://react.dev/) (Vite bundler)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) with custom UB academic palette (UB Blue `#003366`, UB Gold `#FFC107`, Slate accents)
- **Routing**: [React Router DOM](https://reactrouter.com/) (v6)
- **HTTP Client**: [Axios](https://axios-http.com/) with JWT interceptors (configured with `baseURL: http://localhost:5000/api`)
- **Iconography**: [Lucide React](https://lucide.dev/) (strict zero-emoji policy, clean corporate academic iconography)
- **Animations & Effects**: [Framer Motion](https://www.framer.com/motion/) (page transitions, collapsible step animations, cards hover lift & glow, glassmorphism)
- **Celebration Effects**: [canvas-confetti](https://www.npmjs.com/package/canvas-confetti) (triggers blue & gold confetti bursts on 100% milestone completions)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) (ES Modules)
- **Server Framework**: [Express.js](https://expressjs.com/) (Clean MVC architecture)
- **ORM**: [Prisma ORM](https://www.prisma.io/)
- **Database**: **MySQL** (Database name: `ub_navigator`)
- **Security & Auth**: JSON Web Tokens (JWT) + [bcryptjs](https://www.npmjs.com/package/bcryptjs)
- **File Uploads**: [Multer](https://www.npmjs.com/package/multer) for student avatars and official guide illustrations
- **Cross-Origin**: CORS + dotenv configuration

---

## Architecture & Directory Structure

```text
ub-student-navigator/
├── README.md
├── backend/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── prisma/
│   │   ├── schema.prisma        # Complete MySQL Prisma schema
│   │   └── seed.js              # Comprehensive UB seed dataset
│   ├── uploads/                 # Static uploaded avatars & documents
│   └── src/
│       ├── controllers/
│       │   ├── announcementController.js
│       │   ├── authController.js
│       │   ├── dateController.js
│       │   ├── departmentController.js
│       │   ├── establishmentController.js
│       │   ├── faqController.js
│       │   ├── guideController.js
│       │   ├── programmeController.js
│       │   ├── progressController.js
│       │   └── statsController.js
│       ├── middleware/
│       │   ├── adminMiddleware.js
│       │   ├── authMiddleware.js
│       │   └── uploadMiddleware.js
│       ├── routes/
│       │   ├── announcements.js
│       │   ├── auth.js
│       │   ├── departments.js
│       │   ├── establishments.js
│       │   ├── faqs.js
│       │   ├── guides.js
│       │   ├── importantDates.js
│       │   ├── programmes.js
│       │   ├── progress.js
│       │   └── stats.js
│       ├── utils/
│       │   ├── generateToken.js
│       │   ├── prisma.js
│       │   └── slugify.js
│       └── index.js             # Express API Server Entry
└── frontend/
    ├── index.html
    ├── package.json
    ├── postcss.config.js
    ├── tailwind.config.js
    ├── vite.config.js
    └── src/
        ├── App.jsx              # Routes & Protected Route Wrappers
        ├── main.jsx             # React entry point
        ├── index.css            # Tailwind & Glassmorphic utilities
        ├── components/
        │   ├── Confetti.jsx
        │   ├── Effects.jsx
        │   ├── Footer.jsx
        │   ├── GuideCard.jsx
        │   ├── Loader.jsx
        │   ├── Navbar.jsx
        │   ├── RequirementChecklist.jsx
        │   ├── SearchBar.jsx
        │   └── Stepper.jsx
        ├── context/
        │   └── AuthContext.jsx   # Global session state & tokens
        ├── hooks/
        │   └── useAuth.js
        ├── pages/
        │   ├── AdminPanel.jsx
        │   ├── Dashboard.jsx
        │   ├── Departments.jsx
        │   ├── Establishments.jsx
        │   ├── Explore.jsx
        │   ├── GuideDetail.jsx
        │   ├── Home.jsx
        │   ├── Login.jsx
        │   ├── MyGuides.jsx
        │   ├── Programmes.jsx
        │   └── Register.jsx
        └── utils/
            └── api.js           # Axios instance with auth interceptors
```

---

## Database Schema (`schema.prisma`)

The system maps the entire University of Buea organizational hierarchy:
1. **User**: Students, Admins, and Super Admins with matricule, full legal name, encrypted passwords, verification flags, and profile pictures.
2. **StudentProfile**: Faculty/establishment linkage, departmental affiliation, study programme, level (200 to 600+), and phone number.
3. **Establishment**: Faculties and colleges (FET, FHS, FS, FE, COT, ASTI, HTTTC) with campus GPS locations, descriptions, and imagery.
4. **Department**: Academic departments under establishments (e.g. Computer Engineering, Medicine, Software Engineering, Nursing).
5. **Programme**: Degree programs with course codes (BENG-CE, BSC-CS, MD-MED, BTECH-SE) and durations.
6. **Guide**: Administrative procedures categorized by `ADMISSION`, `REGISTRATION`, `FEES`, `MEDICAL`, `ACCOMMODATION`, `CLEARANCE`, `ID_CARD`, `MATRICULATION`, `EXAMS`, `RESULTS`, `OTHER`.
7. **GuideStep**: Chronologically numbered instructions with campus office location tips (e.g. "FET Block B, Room 102").
8. **Requirement**: Physical documentation checklist (e.g. Form B, bank deposit receipt, 4 passport photos).
9. **UserProgress**: Step-by-step student progress tracking (`currentStep`, `isCompleted`).
10. **Announcement**: Urgent and informational campus banners broadcasted by the Vice-Chancellor or Deanery.
11. **ImportantDate**: Official semester examination windows, matriculation dates, and holiday recesses.
12. **Faq**: Authoritative questions and answers on tuition fees, missing course codes, and ID replacement.

---

## Quick Start Setup Instructions

### 1. MySQL Database Preparation
Start your local MySQL server (via XAMPP, WAMP, MySQL Workbench, or MariaDB):
```sql
CREATE DATABASE ub_navigator CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend Setup
```bash
# 1. Navigate to the backend directory
cd backend

# 2. Install dependencies
npm install

# 3. Synchronize Prisma Schema with MySQL database
npx prisma db push

# 4. Seed the database with official University of Buea data
npm run prisma:seed

# 5. Start the backend development server
npm run dev
```
> The API server will start on `http://localhost:5000` (Health Check: `http://localhost:5000/api/health`).

### 3. Frontend Setup
```bash
# 1. Open a new terminal and navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start the Vite React development server
npm run dev
```
> The client app will start on `http://localhost:5173`.

---

## Default Seeded Credentials

You can log in immediately using the credentials below or click the **"Demo Student"** / **"Demo Admin"** buttons directly on the Login page:

| Role | Email / Matricule | Password | Capabilities |
| :--- | :--- | :--- | :--- |
| **Super Admin** | `admin@ub.cm` or `UB-ADMIN-001` | `Admin@UB2026!` | Full Admin Panel CRUD for guides, steps, faculties, announcements, dates, and FAQs |
| **Student** | `student@ub.cm` or `FE21A045` | `Student@UB2026!` | Track active guides, check off Form B steps, view completion certificates, edit profile |

---

## Core API Endpoints

### Authentication & Profile (`/api/auth`)
- `POST /api/auth/register` - Create student account (supports multipart/form-data for profile picture)
- `POST /api/auth/login` - Authenticate via email or matricule
- `GET /api/auth/me` - Fetch authenticated user profile & progress
- `PUT /api/auth/profile` - Update profile phone, level, faculty, or picture

### Academic Guides (`/api/guides`)
- `GET /api/guides` - List guides with filters (`q`, `category`, `establishmentId`, `level`)
- `GET /api/guides/featured` - Retrieve top consulted guides for homepage
- `GET /api/guides/:slug` - Get guide detail with steps, requirements, and user progress
- `POST /api/guides` - *(Admin)* Create guide with nested steps and requirements
- `PUT /api/guides/:id` - *(Admin)* Update guide, steps, and requirements
- `DELETE /api/guides/:id` - *(Admin)* Remove guide

### Progress Tracking (`/api/progress`)
- `GET /api/progress/my-guides` - Get all guides tracked by current student with calculated percentages
- `POST /api/progress/start/:guideId` - Start tracking a guide (initializes at step 1)
- `PUT /api/progress/update/:guideId` - Update current step or set completion
- `DELETE /api/progress/reset/:guideId` - Reset progress back to start

### Faculties & Establishments (`/api/establishments`)
- `GET /api/establishments` - List all UB faculties with department and guide counts
- `GET /api/establishments/:id` - Get faculty details with departments and guides
- `POST /api/establishments` - *(Admin)* Create establishment
- `PUT /api/establishments/:id` - *(Admin)* Update establishment
- `DELETE /api/establishments/:id` - *(Admin)* Delete establishment

### Departments & Programmes (`/api/departments` & `/api/programmes`)
- `GET /api/departments` - List departments (filterable by `establishmentId`)
- `GET /api/programmes` - List degree curricula (filterable by `departmentId`)

### Announcements, Dates & FAQs
- `GET /api/announcements` - List alerts (urgent alerts prioritized)
- `GET /api/important-dates` - List semester milestones
- `GET /api/faqs` - List frequently asked questions
- `GET /api/stats` - Total counts of students, completions, guides, and views

---

## Key Features & Highlights
- **100% Academic Theme**: UB Navy Blue (`#003366`), UB Gold (`#FFC107`), and white glassmorphic styling.
- **Interactive Step Navigation**: Visual stepper with location tip boxes so students know which hall, building, or secretariat to visit.
- **Requirements Checklist**: Interactive document checklist so students verify that birth certificate copies, bank slips, and passport photos are ready.
- **Confetti Celebration**: Triggers particle confetti upon 100% completion of any administrative procedure.
- **No Emojis**: 100% Lucide React icons used throughout the interface for an ultra-clean, professional university feel.
- **Mobile-First Responsive**: Flawless experience across smartphones, tablets, and desktop workstations.
