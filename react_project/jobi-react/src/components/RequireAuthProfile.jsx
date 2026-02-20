import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Wrapper that requires login to view child (e.g. candidate or company profile).
 * If not authenticated, redirects to redirectPath and opens login modal.
 */
const RequireAuthProfile = ({ children, redirectPath }) => {
  const navigate = useNavigate();
  const isAuthenticated = typeof window !== 'undefined' && localStorage.getItem('isAuthenticated') === 'true';

  useEffect(() => {
    if (!isAuthenticated) {
      navigate(redirectPath, { state: { openLoginModal: true }, replace: true });
    }
  }, [isAuthenticated, navigate, redirectPath]);

  if (!isAuthenticated) {
    return (
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="text-center py-5">
            <p className="text-white mb-3">Profilə baxmaq üçün daxil olun.</p>
            <a
              href="#"
              className="btn-ten fw-500 text-white"
              onClick={(e) => {
                e.preventDefault();
                const loginEl = document.getElementById('loginModal');
                if (loginEl && window.bootstrap?.Modal) {
                  window.bootstrap.Modal.getOrCreateInstance(loginEl).show();
                }
              }}
            >
              Daxil ol
            </a>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

export default RequireAuthProfile;
