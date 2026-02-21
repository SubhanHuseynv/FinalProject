import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAuthenticated, getUserRole } from '../api/authService';

const BlockCandidate = ({ children, redirectPath = '/dashboard' }) => {
  const navigate = useNavigate();
  const [authState, setAuthState] = useState(isAuthenticated());
  const [userRole, setUserRole] = useState(getUserRole());

  useEffect(() => {
    const onAuthChange = () => {
      setAuthState(isAuthenticated());
      setUserRole(getUserRole());
    };
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  useEffect(() => {
    if (authState && userRole === 'Candidate') {
      navigate(redirectPath, { replace: true });
    }
  }, [authState, userRole, navigate, redirectPath]);

  if (authState && userRole === 'Candidate') {
    return (
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="text-center py-5">
            <p className="text-white mb-3">Bu səhifəyə giriş icazəniz yoxdur.</p>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default BlockCandidate;
