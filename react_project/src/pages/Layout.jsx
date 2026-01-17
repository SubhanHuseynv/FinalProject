import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollTop from '../components/ScrollTop';

const Layout = ({ children }) => {
  return (
    <div className="main-page-wrapper">
      <Header />
      {children}
      <Footer />
      <ScrollTop />
    </div>
  );
};

export default Layout;
