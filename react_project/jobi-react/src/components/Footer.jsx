import React from 'react';
import { Link } from 'react-router-dom';

const Footer = ({ variant = 'full' }) => {
  const bottomFooterContent = (
    <div className="container-fluid footer-bottom-inner" style={{ maxWidth: '1800px' }}>
      <div className="row align-items-center ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
        <div className="col-lg-4 order-lg-3 mb-15 mb-lg-0">
          <ul className="style-none d-flex order-lg-last justify-content-center justify-content-lg-end social-icon">
            <li><a href="#" aria-label="WhatsApp"><i className="bi bi-whatsapp"></i></a></li>
            <li><a href="#" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a></li>
            <li><a href="#" aria-label="Twitter"><i className="bi bi-twitter-x"></i></a></li>
            <li><a href="#" aria-label="Instagram"><i className="bi bi-instagram"></i></a></li>
          </ul>
        </div>
        <div className="col-lg-4 order-lg-1 mb-15 mb-lg-0">
          <ul className="d-flex style-none bottom-nav justify-content-center justify-content-lg-start flex-wrap">
            <li><Link to="/contact">Privacy & Terms</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>
        <div className="col-lg-4 order-lg-2">
          <p className="text-center mb-0">© {new Date().getFullYear()} Jobi. All rights reserved.</p>
        </div>
      </div>
    </div>
  );

  if (variant === 'bottom') {
    return <div className="bottom-footer">{bottomFooterContent}</div>;
  }

  return (
    <footer className="footer-one footer-elegant">
      <div className="container-fluid" style={{ maxWidth: '1800px' }}>
        <div className="inner-wrapper ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
          <div className="row g-4">
            <div className="col-lg-2 col-md-3 footer-intro mb-20 mb-md-0">
              <div className="logo mb-20">
                <Link to="/job-grid-v3" className="d-inline-block">
                  <img src="/images/logo/logo_03.png" alt="Jobi" className="footer-logo-img" />
                </Link>
              </div>
              <p className="footer-tagline mb-0">Find your dream job or top talent.</p>
              <img src="/images/shape/shape_28.svg" alt="" className="lazy-img mt-60 sm-mt-30 sm-mb-20 d-none d-md-block footer-shape" />
            </div>
            <div className="col-lg-2 col-md-3 col-sm-4 mb-20 mb-md-0">
              <h5 className="footer-title">Services</h5>
              <ul className="footer-nav-link style-none">
                <li><Link to="/job-grid-v3">Browse Jobs</Link></li>
                <li><Link to="/company-v2">Companies</Link></li>
                <li><Link to="/candidates-v1">Candidates</Link></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-3 col-sm-4 mb-20 mb-md-0">
              <h5 className="footer-title">Company</h5>
              <ul className="footer-nav-link style-none">
                <li><Link to="/about-us">About us</Link></li>
                <li><Link to="/blog-v1">Blog</Link></li>
                <li><Link to="/faq">FAQ</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-3 col-sm-4 mb-20 mb-md-0">
              <h5 className="footer-title">Support</h5>
              <ul className="footer-nav-link style-none">
                <li><Link to="/contact">Terms of use</Link></li>
                <li><Link to="/contact">Privacy</Link></li>
                <li><Link to="/contact">Cookie policy</Link></li>
              </ul>
            </div>
            <div className="col-lg-4 mb-20 mb-md-0 footer-newsletter">
              <h5 className="footer-title">Newsletter</h5>
              <p className="footer-newsletter-desc mb-3">Get job alerts and updates.</p>
              <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email" required />
                <button type="submit">Subscribe</button>
              </form>
              <p className="note mt-2 mb-0">We only send relevant content.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-divider"></div>
      <div className="bottom-footer">{bottomFooterContent}</div>
    </footer>
  );
};

export default Footer;
