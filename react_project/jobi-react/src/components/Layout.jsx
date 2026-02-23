import React, { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const PAGES_WITH_DYNAMIC_DATA = [
  '/',
  '/jobs',
  '/jobs/categories',
  '/blog',
  '/companies',
  '/candidates',
];

const Layout = ({ children, footerVariant }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const lastPathRef = useRef(location.pathname);

  const getFooterVariant = () => {
    if (footerVariant !== undefined) return footerVariant;
    const path = location.pathname;
    if (PAGES_WITH_DYNAMIC_DATA.includes(path)) return 'full';
    if ((path.startsWith('/jobs/') && path !== '/jobs/categories') ||
        (path.startsWith('/candidates/') && path !== '/candidates') ||
        (path.startsWith('/companies/') && path !== '/companies') ||
        (path.startsWith('/blog/') && path !== '/blog')) return 'slim';
    return 'none';
  };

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
    } else if (typeof window !== 'undefined' && location.pathname === '/blog') {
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
      {getFooterVariant() !== 'none' && <Footer variant={getFooterVariant()} />}
      <button className="scroll-top" type="button" onClick={handleScrollTop}>
        <i className="bi bi-arrow-up-short"></i>
      </button>
    </div>
  );
};

export default Layout;
