import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Loader from './components/common/Loader';

// Public Layout & Pages
import PublicLayout from './components/layout/PublicLayout';
import HomePage from './pages/public/HomePage';
import StudioPage from './pages/public/StudioPage';
import WorksPage from './pages/public/WorksPage';
import ProjectDetailPage from './pages/public/ProjectDetailPage';
import ResearchPage from './pages/public/ResearchPage';
import ResearchDetailPage from './pages/public/ResearchDetailPage';
import PublicationsPage from './pages/public/PublicationsPage';
import AwardsPage from './pages/public/AwardsPage';
import ContactPage from './pages/public/ContactPage';
import NotFoundPage from './pages/public/NotFoundPage';

// Lazy-loaded Admin Layout & Pages for optimal bundle size
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));
const LoginPage = lazy(() => import('./pages/admin/LoginPage'));
const DashboardPage = lazy(() => import('./pages/admin/DashboardPage'));
const WorksAdminPage = lazy(() => import('./pages/admin/WorksAdminPage'));
const ProjectFormPage = lazy(() => import('./pages/admin/ProjectFormPage'));
const StudioAdminPage = lazy(() => import('./pages/admin/StudioAdminPage'));
const ResearchAdminPage = lazy(() => import('./pages/admin/ResearchAdminPage'));
const PublicationsAdminPage = lazy(() => import('./pages/admin/PublicationsAdminPage'));
const AwardsAdminPage = lazy(() => import('./pages/admin/AwardsAdminPage'));
const SettingsAdminPage = lazy(() => import('./pages/admin/SettingsAdminPage'));

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/about" element={<Navigate to="/studio" replace />} />
        <Route path="/awards" element={<Navigate to="/studio#awards" replace />} />
        <Route path="/publications" element={<Navigate to="/studio#publications" replace />} />
        <Route path="/contact" element={<Navigate to="/studio#contact" replace />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/works/:slug" element={<ProjectDetailPage />} />
        <Route path="/research" element={<ResearchPage />} />
        <Route path="/research/:slug" element={<ResearchDetailPage />} />
        {/* Direct Project routes matching MTA URLs like /inheriting-wetness */}
        <Route path="/:slug" element={<ProjectDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Admin Login Portal (asadullah/login) */}
      <Route
        path="/asadullah/login"
        element={
          <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center"><Loader text="Loading CMS Portal..." /></div>}>
            <LoginPage />
          </Suspense>
        }
      />
      <Route
        path="/admin/login"
        element={
          <Suspense fallback={<div className="min-h-screen bg-black text-white flex items-center justify-center"><Loader text="Loading CMS Portal..." /></div>}>
            <LoginPage />
          </Suspense>
        }
      />
      <Route path="/login" element={<Navigate to="/asadullah/login" replace />} />
      <Route path="/asadullah" element={<Navigate to="/asadullah/login" replace />} />

      {/* Protected Admin Routes (Lazy) */}
      <Route
        path="/admin"
        element={
          <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><Loader text="Loading CMS..." /></div>}>
            <AdminLayout />
          </Suspense>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="works" element={<DashboardPage />} />
        <Route path="studio" element={<DashboardPage />} />
        <Route path="awards" element={<DashboardPage />} />
        <Route path="publications" element={<DashboardPage />} />
        <Route path="settings" element={<DashboardPage />} />
        <Route path="works/new" element={<ProjectFormPage />} />
        <Route path="works/:id/edit" element={<ProjectFormPage />} />
      </Route>
    </Routes>
  );
}

export default App;
