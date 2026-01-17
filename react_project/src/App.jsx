import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Preloader from './components/Preloader';
import LazyLoadHandler from './components/LazyLoadHandler';
import Home from './pages/Home';

// Import all pages
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Pricing from './pages/Pricing';
import FAQ from './pages/FAQ';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';

// Job pages
import JobListV1 from './pages/jobs/JobListV1';
import JobListV2 from './pages/jobs/JobListV2';
import JobListV3 from './pages/jobs/JobListV3';
import JobGridV1 from './pages/jobs/JobGridV1';
import JobGridV2 from './pages/jobs/JobGridV2';
import JobGridV3 from './pages/jobs/JobGridV3';
import JobDetailsV1 from './pages/jobs/JobDetailsV1';
import JobDetailsV2 from './pages/jobs/JobDetailsV2';

// Candidate pages
import CandidatesV1 from './pages/candidates/CandidatesV1';
import CandidatesV2 from './pages/candidates/CandidatesV2';
import CandidatesV3 from './pages/candidates/CandidatesV3';
import CandidatesV4 from './pages/candidates/CandidatesV4';
import CandidateProfileV1 from './pages/candidates/CandidateProfileV1';
import CandidateProfileV2 from './pages/candidates/CandidateProfileV2';

// Company pages
import CompanyV1 from './pages/company/CompanyV1';
import CompanyV2 from './pages/company/CompanyV2';
import CompanyV3 from './pages/company/CompanyV3';
import CompanyV4 from './pages/company/CompanyV4';
import CompanyDetails from './pages/company/CompanyDetails';

// Blog pages
import BlogV1 from './pages/blog/BlogV1';
import BlogV2 from './pages/blog/BlogV2';
import BlogV3 from './pages/blog/BlogV3';
import BlogDetails from './pages/blog/BlogDetails';

// Home variants
import Index2 from './pages/Index2';
import Index3 from './pages/Index3';
import Index4 from './pages/Index4';
import Index5 from './pages/Index5';
import Index6 from './pages/Index6';
import Index7 from './pages/Index7';

// Dashboard pages
import CandidateDashboardIndex from './pages/dashboard/CandidateDashboardIndex';
import CandidateDashboardProfile from './pages/dashboard/CandidateDashboardProfile';
import CandidateDashboardResume from './pages/dashboard/CandidateDashboardResume';
import CandidateDashboardSavedJobs from './pages/dashboard/CandidateDashboardSavedJobs';
import CandidateDashboardJobAlert from './pages/dashboard/CandidateDashboardJobAlert';
import CandidateDashboardMessage from './pages/dashboard/CandidateDashboardMessage';
import CandidateDashboardSettings from './pages/dashboard/CandidateDashboardSettings';
import CandidateDashboardSettingsPassChange from './pages/dashboard/CandidateDashboardSettingsPassChange';

import EmployerDashboardIndex from './pages/dashboard/EmployerDashboardIndex';
import EmployerDashboardProfile from './pages/dashboard/EmployerDashboardProfile';
import EmployerDashboardJobs from './pages/dashboard/EmployerDashboardJobs';
import EmployerDashboardSubmitJob from './pages/dashboard/EmployerDashboardSubmitJob';
import EmployerDashboardSavedCandidate from './pages/dashboard/EmployerDashboardSavedCandidate';
import EmployerDashboardMessage from './pages/dashboard/EmployerDashboardMessage';
import EmployerDashboardMembership from './pages/dashboard/EmployerDashboardMembership';
import EmployerDashboardSettings from './pages/dashboard/EmployerDashboardSettings';
import EmployerDashboardSettingsPassChange from './pages/dashboard/EmployerDashboardSettingsPassChange';

function App() {
  useEffect(() => {
    // Initialize theme scripts after component mounts
    const initScripts = () => {
      if (window.jQuery) {
        // Initialize nice select
        if (window.jQuery.fn.niceSelect) {
          window.jQuery('.nice-select').niceSelect();
        }
        
        // Initialize lazy loading
        if (window.jQuery.fn.Lazy) {
          window.jQuery('.lazy-img').Lazy({
            effect: 'fadeIn',
            threshold: 300
          });
        }
        
        // Initialize WOW animations
        if (window.WOW) {
          new window.WOW().init();
        }
        
        // Initialize sliders
        if (window.jQuery.fn.slick) {
          // Expert slider
          if (window.jQuery('.expert-slider-one').length) {
            window.jQuery('.expert-slider-one').slick({
              slidesToShow: 4,
              slidesToScroll: 1,
              arrows: true,
              prevArrow: '.prev_a',
              nextArrow: '.next_a',
              responsive: [
                { breakpoint: 1200, settings: { slidesToShow: 3 } },
                { breakpoint: 992, settings: { slidesToShow: 2 } },
                { breakpoint: 768, settings: { slidesToShow: 1 } }
              ]
            });
          }
          
          // Feedback slider
          if (window.jQuery('.feedback-slider-one').length) {
            window.jQuery('.feedback-slider-one').slick({
              slidesToShow: 2,
              slidesToScroll: 1,
              arrows: true,
              prevArrow: '.prev_b',
              nextArrow: '.next_b',
              responsive: [
                { breakpoint: 992, settings: { slidesToShow: 1 } }
              ]
            });
          }
          
          // Partner slider
          if (window.jQuery('.partner-slider').length) {
            window.jQuery('.partner-slider').slick({
              slidesToShow: 6,
              slidesToScroll: 1,
              arrows: false,
              autoplay: true,
              responsive: [
                { breakpoint: 1200, settings: { slidesToShow: 4 } },
                { breakpoint: 768, settings: { slidesToShow: 3 } },
                { breakpoint: 576, settings: { slidesToShow: 2 } }
              ]
            });
          }
        }
      }
    };

    // Wait for jQuery and other scripts to load
    if (window.jQuery) {
      initScripts();
    } else {
      const checkJQuery = setInterval(() => {
        if (window.jQuery) {
          clearInterval(checkJQuery);
          initScripts();
        }
      }, 100);
      
      return () => clearInterval(checkJQuery);
    }
  }, []);

  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <Preloader />
      <LazyLoadHandler />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/index-2" element={<Index2 />} />
        <Route path="/index-3" element={<Index3 />} />
        <Route path="/index-4" element={<Index4 />} />
        <Route path="/index-5" element={<Index5 />} />
        <Route path="/index-6" element={<Index6 />} />
        <Route path="/index-7" element={<Index7 />} />
        
        {/* Essential Pages */}
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/404" element={<NotFound />} />
        
        {/* Job Pages */}
        <Route path="/job-list-v1" element={<JobListV1 />} />
        <Route path="/job-list-v2" element={<JobListV2 />} />
        <Route path="/job-list-v3" element={<JobListV3 />} />
        <Route path="/job-grid-v1" element={<JobGridV1 />} />
        <Route path="/job-grid-v2" element={<JobGridV2 />} />
        <Route path="/job-grid-v3" element={<JobGridV3 />} />
        <Route path="/job-details-v1" element={<JobDetailsV1 />} />
        <Route path="/job-details-v2" element={<JobDetailsV2 />} />
        
        {/* Candidate Pages */}
        <Route path="/candidates-v1" element={<CandidatesV1 />} />
        <Route path="/candidates-v2" element={<CandidatesV2 />} />
        <Route path="/candidates-v3" element={<CandidatesV3 />} />
        <Route path="/candidates-v4" element={<CandidatesV4 />} />
        <Route path="/candidate-profile-v1" element={<CandidateProfileV1 />} />
        <Route path="/candidate-profile-v2" element={<CandidateProfileV2 />} />
        
        {/* Company Pages */}
        <Route path="/company-v1" element={<CompanyV1 />} />
        <Route path="/company-v2" element={<CompanyV2 />} />
        <Route path="/company-v3" element={<CompanyV3 />} />
        <Route path="/company-v4" element={<CompanyV4 />} />
        <Route path="/company-details" element={<CompanyDetails />} />
        
        {/* Blog Pages */}
        <Route path="/blog-v1" element={<BlogV1 />} />
        <Route path="/blog-v2" element={<BlogV2 />} />
        <Route path="/blog-v3" element={<BlogV3 />} />
        <Route path="/blog-details" element={<BlogDetails />} />
        
        {/* Dashboard Pages */}
        <Route path="/dashboard/candidate-dashboard-index" element={<CandidateDashboardIndex />} />
        <Route path="/dashboard/candidate-dashboard-profile" element={<CandidateDashboardProfile />} />
        <Route path="/dashboard/candidate-dashboard-resume" element={<CandidateDashboardResume />} />
        <Route path="/dashboard/candidate-dashboard-saved-jobs" element={<CandidateDashboardSavedJobs />} />
        <Route path="/dashboard/candidate-dashboard-job-alert" element={<CandidateDashboardJobAlert />} />
        <Route path="/dashboard/candidate-dashboard-message" element={<CandidateDashboardMessage />} />
        <Route path="/dashboard/candidate-dashboard-settings" element={<CandidateDashboardSettings />} />
        <Route path="/dashboard/candidate-dashboard-settings(pass-change)" element={<CandidateDashboardSettingsPassChange />} />
        
        <Route path="/dashboard/employer-dashboard-index" element={<EmployerDashboardIndex />} />
        <Route path="/dashboard/employer-dashboard-profile" element={<EmployerDashboardProfile />} />
        <Route path="/dashboard/employer-dashboard-jobs" element={<EmployerDashboardJobs />} />
        <Route path="/dashboard/employer-dashboard-submit-job" element={<EmployerDashboardSubmitJob />} />
        <Route path="/dashboard/employer-dashboard-saved-candidate" element={<EmployerDashboardSavedCandidate />} />
        <Route path="/dashboard/employer-dashboard-message" element={<EmployerDashboardMessage />} />
        <Route path="/dashboard/employer-dashboard-membership" element={<EmployerDashboardMembership />} />
        <Route path="/dashboard/employer-dashboard-settings" element={<EmployerDashboardSettings />} />
        <Route path="/dashboard/employer-dashboard-settings(pass-change)" element={<EmployerDashboardSettingsPassChange />} />
        
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
