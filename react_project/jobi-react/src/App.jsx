import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useParams } from 'react-router-dom';
import { API_BASE } from './api/config';
import { isAuthenticated, isUserAdmin } from './api/authService';
import Layout from './components/Layout';
import RequireAuthProfile from './components/RequireAuthProfile';
import BlogV1 from './pages/BlogV1';
import BlogDetails from './pages/BlogDetails';
import CandidateProfileV1 from './pages/CandidateProfileV1';
import CandidatesV1 from './pages/CandidatesV1';
import CompanyDetails from './pages/CompanyDetails';
import CompanyV2 from './pages/CompanyV2';
import JobGridV3 from './pages/JobGridV3';
import JobDetailsV1 from './pages/JobDetailsV1';
import JobCategories from './pages/JobCategories';
import Signup from './pages/Signup';
import EmailConfirmation from './pages/EmailConfirmation';
import ForgotPassword from './pages/ForgotPassword';
import NotFound from './pages/NotFound';
import BlockCandidate from './components/BlockCandidate';
import DashboardLayout from './components/DashboardLayout';
import ProfilePage from './pages/dashboard/ProfilePage';
import CandidateResume from './pages/dashboard/CandidateResume';
import SavedJobs from './pages/dashboard/SavedJobs';
import SubmitJob from './pages/dashboard/SubmitJob';
import SavedCandidates from './pages/dashboard/SavedCandidates';
import MyJobs from './pages/dashboard/MyJobs';
import MyBlogs from './pages/dashboard/MyBlogs';
import './App.css';

function RedirectToJob() {
  const { id } = useParams();
  return <Navigate to={`/jobs/${id}`} replace />;
}
function RedirectToCandidate() {
  const { id } = useParams();
  return <Navigate to={`/candidates/${id}`} replace />;
}
function RedirectToCompany() {
  const { id } = useParams();
  return <Navigate to={`/companies/${id}`} replace />;
}
function RedirectToBlog() {
  const { id } = useParams();
  return <Navigate to={`/blog/${id}`} replace />;
}

function AdminRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!isAuthenticated() || !isUserAdmin()) {
      navigate('/', { state: { openLoginModal: true }, replace: true });
      return;
    }
    window.location.href = `${API_BASE.replace(/\/$/, '')}/admin`;
  }, [navigate]);
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100">
      <p className="mb-0">Admin panelə yönləndirilir...</p>
    </div>
  );
}

function HangfireRedirect() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!isAuthenticated()) {
      navigate('/', { state: { openLoginModal: true }, replace: true });
      return;
    }
    if (!isUserAdmin()) {
      navigate('/', { replace: true });
      return;
    }
    window.location.href = `${API_BASE.replace(/\/$/, '')}/hangfire`;
  }, [navigate]);
  return (
    <div className="d-flex align-items-center justify-content-center min-vh-100">
      <p className="mb-0">Hangfire Dashboard-a yönləndirilir...</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<JobGridV3 />} />
          <Route path="blog" element={<BlogV1 />} />
          <Route path="blog/:id" element={<BlogDetails />} />
          <Route path="candidates/:id" element={<RequireAuthProfile redirectPath="/candidates"><CandidateProfileV1 /></RequireAuthProfile>} />
          <Route path="candidates" element={<BlockCandidate><CandidatesV1 /></BlockCandidate>} />
          <Route path="companies/:id" element={<RequireAuthProfile redirectPath="/companies"><CompanyDetails /></RequireAuthProfile>} />
          <Route path="companies" element={<CompanyV2 />} />
          <Route path="jobs/categories" element={<JobCategories />} />
          <Route path="jobs/:id" element={<JobDetailsV1 />} />
          <Route path="jobs" element={<JobGridV3 />} />
          <Route path="signup" element={<Signup />} />
          <Route path="confirm-email" element={<EmailConfirmation />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
          <Route path="admin" element={<AdminRedirect />} />
          <Route path="hangfire" element={<HangfireRedirect />} />
          <Route path="job-grid-v3" element={<Navigate to="/jobs" replace />} />
          <Route path="job-list-v1" element={<Navigate to="/jobs" replace />} />
          <Route path="job-details-v1/:id" element={<RedirectToJob />} />
          <Route path="job-categories" element={<Navigate to="/jobs/categories" replace />} />
          <Route path="candidates-v1" element={<Navigate to="/candidates" replace />} />
          <Route path="candidate-profile-v1/:id" element={<RedirectToCandidate />} />
          <Route path="company-v2" element={<Navigate to="/companies" replace />} />
          <Route path="company-details/:id" element={<RedirectToCompany />} />
          <Route path="blog-v1" element={<Navigate to="/blog" replace />} />
          <Route path="blog-details/:id" element={<RedirectToBlog />} />
          <Route path="*" element={<NotFound />} />
        </Route>
        
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard/profile" replace />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="resume" element={<CandidateResume />} />
          <Route path="saved-jobs" element={<SavedJobs />} />
          <Route path="submit-job" element={<SubmitJob />} />
          <Route path="my-jobs" element={<MyJobs />} />
          <Route path="saved-candidates" element={<SavedCandidates />} />
          <Route path="blogs" element={<MyBlogs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
