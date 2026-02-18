import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children, footerVariant = 'full' }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lastPathRef = useRef(location.pathname);

  useEffect(() => {
    if (location.state?.openLoginModal && typeof window !== 'undefined' && window.bootstrap?.Modal) {
      const t = setTimeout(() => {
        const loginEl = document.getElementById('loginModal');
        if (loginEl) {
          window.bootstrap.Modal.getOrCreateInstance(loginEl).show();
        }
        navigate(location.pathname, { replace: true, state: {} });
      }, 100);
      return () => clearTimeout(t);
    }
  }, [location.state?.openLoginModal, location.pathname, navigate]);

  useEffect(() => {
    const key = 'scroll:' + location.pathname;
    const saved = sessionStorage.getItem(key);
    if (typeof window !== 'undefined' && saved) {
      const top = parseInt(saved, 10) || 0;
      window.scrollTo({ top, left: 0, behavior: 'auto' });
    } else if (typeof window !== 'undefined' && location.pathname === '/blog-v1') {
      const prevKey = 'scroll:' + lastPathRef.current;
      const prevTop = sessionStorage.getItem(prevKey);
      if (prevTop) {
        const top = parseInt(prevTop, 10) || 0;
        window.scrollTo({ top, left: 0, behavior: 'auto' });
        sessionStorage.setItem(key, String(top));
      }
    }
    return () => {
      if (typeof window !== 'undefined') {
        const prevKey = 'scroll:' + lastPathRef.current;
        sessionStorage.setItem(prevKey, String(window.scrollY || 0));
        lastPathRef.current = location.pathname;
      }
    };
  }, [location.pathname]);
  const handleScrollTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  };
  return (
    <div className="main-page-wrapper">
      <Header />
      {children ? children : <Outlet />}
      <Footer variant={footerVariant} />
      <button className="scroll-top" type="button" onClick={handleScrollTop}>
        <i className="bi bi-arrow-up-short"></i>
      </button>
    </div>
  );
};

export default Layout;
