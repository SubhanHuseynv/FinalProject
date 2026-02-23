import React, { useState, useEffect } from 'react';
import { getDashboardRole, getUserRole } from '../../api/authService';
import CandidateProfile from './CandidateProfile';
import EmployerProfile from './EmployerProfile';

const ProfilePage = () => {
  const [userRole, setUserRole] = useState(getDashboardRole() || getUserRole());

  useEffect(() => {
    const onAuthChange = () => setUserRole(getDashboardRole() || getUserRole());
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  if (userRole === 'Employer') {
    return <EmployerProfile />;
  }

  return <CandidateProfile />;
};

export default ProfilePage;
