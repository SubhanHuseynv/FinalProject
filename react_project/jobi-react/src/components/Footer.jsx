import React from 'react';
import { Link } from 'react-router-dom';

const Footer = ({ variant = 'full' }) => {
  if (variant === 'bottom') {
    return (
      <div className="bottom-footer">
        <div className="container-fluid" style={{ maxWidth: '1800px' }}>
          <div className="row align-items-center ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
            <div className="col-lg-4 order-lg-3 mb-15">
              <ul className="style-none d-flex order-lg-last justify-content-center justify-content-lg-end social-icon">
                <li><a href="#"><i className="bi bi-whatsapp"></i></a></li>
                <li><a href="#"><i className="bi bi-dribbble"></i></a></li>
                <li><a href="#"><i className="bi bi-google"></i></a></li>
                <li><a href="#"><i className="bi bi-instagram"></i></a></li>
              </ul>
            </div>
            <div className="col-lg-4 order-lg-1 mb-15">
              <ul className="d-flex style-none bottom-nav justify-content-center justify-content-lg-start">
                <li><Link to="/contact">Privacy & Terms.</Link></li>
                <li><Link to="/contact"> Contact Us</Link></li>
              </ul>
            </div>
            <div className="col-lg-4 order-lg-2">
              <p className="text-center mb-15">Copyright @2023 jobi inc.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="footer-one">
      <div className="container-fluid" style={{ maxWidth: '1800px' }}>
        <div className="inner-wrapper ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
          <div className="row">
            <div className="col-lg-2 col-md-3 footer-intro mb-15">
              <div className="logo mb-15">
                <Link to="/" className="d-flex align-items-center">
                  <img src="/images/logo/logo_03.png" alt="" />
                </Link>
              </div> 
              <img src="/images/shape/shape_28.svg" alt="" className="lazy-img mt-80 sm-mt-30 sm-mb-20" />
            </div>
            <div className="col-lg-2 col-md-3 col-sm-4 mb-20">
              <h5 className="footer-title">Services​</h5>
              <ul className="footer-nav-link style-none">
                <li><Link to="/job-grid-v3">Browse Jobs</Link></li>
                <li><Link to="/company-v2">Companies</Link></li>
                <li><Link to="/candidates-v1">Candidates</Link></li>
                <li><a href="#">Pricing</a></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-3 col-sm-4 mb-20">
              <h5 className="footer-title">Company</h5>
              <ul className="footer-nav-link style-none">
                <li><Link to="/about-us">About us</Link></li>
                <li><Link to="/blog-v1">Blogs</Link></li>
                <li><Link to="/faq">FAQ’s</Link></li>
                <li><Link to="/contact">Contact</Link></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-3 col-sm-4 mb-20">
              <h5 className="footer-title">Support</h5>
              <ul className="footer-nav-link style-none">
                <li><Link to="/contact">Terms of use</Link></li>
                <li><Link to="/contact">Terms & conditions</Link></li>
                <li><Link to="/contact">Privacy</Link></li>
                <li><Link to="/contact">Cookie policy</Link></li>
              </ul>
            </div>
            <div className="col-lg-4 mb-20 footer-newsletter">
              <h5 className="footer-title">Newsletter</h5>
              <p>Join & get important new regularly</p>
              <form action="#" className="d-flex">
                <input type="email" placeholder="Enter your email*" />
                <button>Send</button>
              </form>
              <p className="note">We only send interesting and relevant emails.</p>
            </div>
          </div>
        </div> 
      </div>
      <div className="bottom-footer">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-4 order-lg-3 mb-15">
              <ul className="style-none d-flex order-lg-last justify-content-center justify-content-lg-end social-icon">
                <li><a href="#"><i className="bi bi-whatsapp"></i></a></li>
                <li><a href="#"><i className="bi bi-dribbble"></i></a></li>
                <li><a href="#"><i className="bi bi-google"></i></a></li>
                <li><a href="#"><i className="bi bi-instagram"></i></a></li>
              </ul>
            </div>
            <div className="col-lg-4 order-lg-1 mb-15">
              <ul className="d-flex style-none bottom-nav justify-content-center justify-content-lg-start">
                <li><Link to="/contact">Privacy & Terms.</Link></li>
                <li><Link to="/contact"> Contact Us</Link></li>
              </ul>
            </div>
            <div className="col-lg-4 order-lg-2">
              <p className="text-center mb-15">Copyright @2023 jobi inc.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
