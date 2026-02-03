import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  return (
    <div className="main-page-wrapper">
      <Header />
      
      <Outlet />

      <Footer />

      <button className="scroll-top">
        <i className="bi bi-arrow-up-short"></i>
      </button>
    </div>
  );
};

export default Layout;
