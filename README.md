# ASADULLAH — Architecture Portfolio Website

A full-stack, contemporary architecture portfolio and content management system for **ASADULLAH**, inspired by the visual language, minimalism, editorial typography, and project-focused experience of leading contemporary architecture monographs and studios.

---

## Brand & Design Language

- **Studio**: ASADULLAH — Architecture / Research / Design
- **Location**: Dhaka, Bangladesh · Bengal Delta
- **Philosophy**: Tectonic poetics of silt, kiln-fired masonry, natural ventilation, and tropical light
- **Design Aesthetic**: Minimalist, editorial, responsive, clean typography (Inter & Outfit), warm stone tones (`#F8F7F4`), near-black typography (`#111111`), subtle micro-interactions (Framer Motion).

---

## Tech Stack

### Frontend
- **Framework**: React 18 with Vite
- **Styling**: Tailwind CSS with custom architectural design tokens
- **Routing**: React Router v6 (Public & Protected Admin Trees)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Security**: DOMPurify for HTML sanitization
- **HTTP**: Axios with `withCredentials: true`

### Backend
- **Runtime**: Node.js & Express.js
- **Database**: MongoDB & Mongoose
- **Image Storage**: Cloudinary (with local disk fallback for zero-config offline dev)
- **Authentication**: JWT stored in secure HttpOnly cookies + bcryptjs password hashing
- **Security**: Helmet, CORS, Rate Limiting, express-validator patterns

---

## Directory Structure

```
d:\Asadullah\
├── client/                          # React + Vite frontend
│   ├── public/
│   │   └── favicon.svg              # Minimalist architectural monogram
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/               # ImageUploader, GalleryManager
│   │   │   ├── common/              # Button, Input, Modal, Loader, EmptyState, CloudinaryImage, RichTextRenderer
│   │   │   ├── home/                # Hero, FeaturedWork, StudioIntro, ResearchPreview
│   │   │   ├── layout/              # Header, Footer, MobileMenu, PublicLayout, AdminLayout, AdminSidebar
│   │   │   └── works/               # ProjectGrid, ProjectCard, ProjectFilter, LightboxModal
│   │   ├── context/                 # AuthContext, ToastContext
│   │   ├── pages/
│   │   │   ├── admin/               # LoginPage, DashboardPage, WorksAdminPage, ProjectFormPage, StudioAdminPage, etc.
│   │   │   └── public/              # HomePage, StudioPage, WorksPage, ProjectDetailPage, ResearchPage, etc.
│   │   ├── services/                # Centralized Axios API client
│   │   ├── App.jsx                  # Main route tree with React.lazy code-splitting
│   │   ├── index.css                # Tailwind directives & editorial typography
│   │   └── main.jsx
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                          # Express.js REST API
│   ├── config/                      # db.js (MongoDB Atlas + Memory fallback)
│   ├── controllers/                 # authController, projectController, studioController, researchController, etc.
│   ├── middleware/                  # auth, errorHandler, rateLimiter, upload
│   ├── models/                      # Admin, Studio, Project, Research, Publication, Award, SiteSettings
│   ├── routes/                      # auth, studio, projects, research, publications, awards, settings, upload
│   ├── seed/                        # seed.js and rich architectural demo datasets
│   ├── services/                    # Cloudinary upload and deletion service
│   └── server.js                    # Express app entry & sitemap.xml generator
│
├── .env.example
├── .gitignore
├── vercel.json                      # Monorepo deployment routing for Vercel
├── package.json                     # Root scripts
└── README.md
```

---

## Quick Start (Local Development)

### 1. Install Dependencies
```bash
# In the root directory:
npm run install:all
```
Or install each individually:
```bash
cd server && npm install
cd ../client && npm install
```

### 2. Environment Variables
Copy `.env.example` to `server/.env`:
```bash
cp .env.example server/.env
```

If you do not configure `MONGODB_URI` or `CLOUDINARY_*` keys, the server will automatically use an **in-memory database** and **local disk storage fallback** so you can test the application immediately with zero setup!

### 3. Seed Database
Seed the database with rich architectural projects, essays, monographs, and awards:
```bash
npm run seed
```

### 4. Run Development Servers
Start both backend API (`:5000`) and frontend Vite server (`:5173`) concurrently:
```bash
npm run dev
```

Or run them in separate terminals:
- Backend: `npm run server` (runs at http://localhost:5000)
- Frontend: `npm run client` (runs at http://localhost:5173)

---

## Admin Credentials (Seed Default)

- **Portal URL**: [http://localhost:5173/admin/login](http://localhost:5173/admin/login)
- **Email**: `admin@asadullah.com`
- **Password**: `Admin@2024`

*(A one-click demo login button is provided on the login page for instant access)*

---

## Core Features & Editorial UX

1. **Homepage (`/`)**:
   - Full-viewport architectural hero image with letter-spaced typography
   - Asymmetric editorial grid of selected featured works
   - Studio philosophy banner on warm architectural off-white
   - Spatial research and monographs teaser

2. **Works Catalog (`/works`)**:
   - Filter by typology (Residential, Cultural, Community, Institutional, Research, etc.)
   - Filter by year and live instant search
   - Smooth hover zoom and metadata display

3. **Project Detail Page (`/works/:slug`)**:
   - Full-width hero photograph
   - Detailed architectural data table (Architects, Client, Area, Design/Construction period, Status, Typology)
   - Long-form project description & tectonic concept statement
   - Visual documentation gallery with tabs for Photography vs. Architectural Drawings
   - Fullscreen **Lightbox modal** with arrow key navigation, captions, and counter
   - Adjacent previous/next project navigation

4. **Studio Page (`/studio`)**:
   - Architectural practice overview & manifesto
   - Principal architect portrait & biographical note
   - Philosophy & Methodology sections
   - Team & research wing introductions

5. **Research (`/research` & `/research/:slug`)**:
   - Long-form essays on delta urbanism, masonry porosity, flood prototypes, and bamboo joinery
   - Field photography documentation

6. **Publications (`/publications`)**:
   - Monographs, catalogs, and critical anthologies with cover visuals and publisher links

7. **Awards (`/awards`)**:
   - Chronological honors, prizes, and institutional citations

8. **Contact & Inquiries (`/contact`)**:
   - Direct physical coordinates in Dhaka, telephone, and email
   - Interactive commission inquiry form

9. **Dynamic Admin CMS (`/admin`)**:
   - **Dashboard**: Stats on projects, research, publications, awards, and recent works
   - **Works Manager**: Full CRUD for projects, cover image uploader, multi-image gallery manager with reordering and drawings classification
   - **Studio Editor**: Full editorial text editor and portrait uploader
   - **Research Manager**: Add/edit spatial studies with abstracts and content
   - **Publications Manager**: Add/edit books, monographs, and publisher links
   - **Awards Manager**: Add/edit citations and honors
   - **Settings & Password**: Update studio coordinates, homepage hero visual, and change admin password

10. **SEO & Performance**:
    - Dynamic page titles and meta descriptions
    - XML Sitemap automatically generated at `/api/sitemap.xml`
    - Code-split admin routes (`React.lazy`)
    - Optimized Cloudinary URLs and lazy-loaded imagery

---

## Deployment to Vercel

The repository is configured for monorepo deployment on Vercel via [`vercel.json`](file:///d:/Asadullah/vercel.json):
1. Push repository to GitHub/GitLab.
2. Import project in Vercel.
3. Add environment variables in Vercel Project Settings:
   - `MONGODB_URI`: Your MongoDB Atlas cluster connection string
   - `JWT_SECRET`: Random 64-character secret
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
4. Deploy!
