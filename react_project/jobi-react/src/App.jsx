import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import BlogV1 from './pages/BlogV1';
import BlogDetails from './pages/BlogDetails';
import CandidateProfileV1 from './pages/CandidateProfileV1';
import CandidatesV1 from './pages/CandidatesV1';
import CompanyDetails from './pages/CompanyDetails';
import CompanyV2 from './pages/CompanyV2';
import JobListV1 from './pages/JobListV1';
import JobGridV3 from './pages/JobGridV3';
import JobDetailsV1 from './pages/JobDetailsV1';
import JobCategories from './pages/JobCategories';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about-us" element={<AboutUs />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<Faq />} />
          <Route path="blog-v1" element={<BlogV1 />} />
          <Route path="blog-details/:id" element={<BlogDetails />} />
          <Route path="candidate-profile-v1/:id?" element={<CandidateProfileV1 />} />
          <Route path="candidates-v1" element={<CandidatesV1 />} />
          <Route path="company-details" element={<CompanyDetails />} />
          <Route path="company-v2" element={<CompanyV2 />} />
          <Route path="job-list-v1" element={<JobListV1 />} />
          <Route path="job-grid-v3" element={<JobGridV3 />} />
          <Route path="job-categories" element={<JobCategories />} />
          <Route path="job-details-v1/:id" element={<JobDetailsV1 />} />
          <Route path="signup" element={<Signup />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
