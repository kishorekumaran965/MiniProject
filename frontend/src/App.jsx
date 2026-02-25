import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import StartupsPage from './pages/StartupsPage';
import StartupDetailPage from './pages/StartupDetailPage';
import MentorsPage from './pages/MentorsPage';
import MentorApprovalPage from './pages/MentorApprovalPage';
import InvestmentsPage from './pages/InvestmentsPage';
import FundingApplicationsPage from './pages/FundingApplicationsPage';
import ResearchProjectsPage from './pages/ResearchProjectsPage';
import ResearchProjectDetailPage from './pages/ResearchProjectDetailPage';
import PatentsPage from './pages/PatentsPage';
import MessagesPage from './pages/MessagesPage';
import NotificationsPage from './pages/NotificationsPage';
import UsersPage from './pages/UsersPage';

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected — any authenticated role */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/startups" element={<StartupsPage />} />
              <Route path="/startups/:id" element={<StartupDetailPage />} />
              <Route path="/mentors" element={<MentorsPage />} />
              <Route path="/investments" element={<InvestmentsPage />} />
              <Route path="/funding-applications" element={<FundingApplicationsPage />} />
              <Route path="/projects" element={<ResearchProjectsPage />} />
              <Route path="/projects/:id" element={<ResearchProjectDetailPage />} />
              <Route path="/patents" element={<PatentsPage />} />
              <Route path="/messages" element={<MessagesPage />} />
              <Route path="/notifications" element={<NotificationsPage />} />

              {/* ADMIN only */}
              <Route element={<ProtectedRoute allowedRoles={['ADMIN']} />}>
                <Route path="/admin/mentors/pending" element={<MentorApprovalPage />} />
                <Route path="/admin/users" element={<UsersPage />} />
              </Route>
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
