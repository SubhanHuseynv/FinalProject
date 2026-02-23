import React from 'react';
import { Link } from 'react-router-dom';

const Footer = ({ variant = 'full' }) => {
  const bottomFooterContent = (
    <div className="container-fluid footer-bottom-inner" style={{ maxWidth: '1800px' }}>
      <div className="row align-items-center ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
        <div className="col-12">
          <p className="text-center mb-0">© {new Date().getFullYear()} Jobi. All rights reserved.</p>
        </div>
      </div>
    </div>
  );

  if (variant === 'bottom') {
    return <div className="bottom-footer">{bottomFooterContent}</div>;
  }

  if (variant === 'slim') {
    return (
      <footer className="footer-one footer-slim" style={{ padding: '40px 0 24px', background: 'linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%)' }}>
        <div className="container" style={{ maxWidth: '600px' }}>
          <div className="text-center mb-4">
            <h6 className="mb-2" style={{ fontSize: '15px', fontWeight: 600, color: '#334155' }}>Newsletter</h6>
            <p className="mb-3" style={{ fontSize: '14px', color: '#64748b' }}>Get job alerts and updates.</p>
            <form className="footer-newsletter-form d-flex gap-2 justify-content-center flex-wrap" onSubmit={(e) => e.preventDefault()} style={{ maxWidth: '400px', margin: '0 auto' }}>
              <input type="email" placeholder="Enter your email" required style={{ flex: '1', minWidth: '200px', padding: '10px 14px', borderRadius: '8px', border: '1px solid #e2e8f0' }} />
              <button type="submit" style={{ padding: '10px 20px', borderRadius: '8px', background: '#059669', color: '#fff', border: 'none', fontWeight: 500 }}>Subscribe</button>
            </form>
          </div>
          <div className="footer-divider" style={{ margin: '24px 0', borderTop: '1px solid #e2e8f0' }}></div>
          <div className="text-center" style={{ fontSize: '13px', color: '#64748b' }}>
            © {new Date().getFullYear()} Jobi. All rights reserved.
          </div>
        </div>
      </footer>
    );
  }

  if (variant === 'none') {
    return null;
  }

  return (
    <footer className="footer-one footer-elegant">
      <div className="container-fluid" style={{ maxWidth: '1800px' }}>
        <div className="inner-wrapper ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
          <div className="row g-4">
            <div className="col-lg-2 col-md-3 footer-intro mb-20 mb-md-0">
              <div className="logo mb-20">
                <Link to="/jobs" className="d-inline-block">
                  <img src="/images/logo/logo_03.png" alt="Jobi" className="footer-logo-img" />
                </Link>
              </div>
              <p className="footer-tagline mb-0">Find your dream job or top talent.</p>
              <img src="/images/shape/shape_28.svg" alt="" className="lazy-img mt-60 sm-mt-30 sm-mb-20 d-none d-md-block footer-shape" />
            </div>
            <div className="col-lg-3 col-md-4 mb-20 mb-md-0">
              <h5 className="footer-title">Explore</h5>
              <ul className="footer-nav-link style-none">
                <li><Link to="/jobs">Jobs</Link></li>
                <li><Link to="/companies">Companies</Link></li>
                <li><Link to="/candidates">Candidates</Link></li>
                <li><Link to="/blog">Blog</Link></li>
              </ul>
            </div>
            <div className="col-lg-5 col-md-6 mb-20 mb-md-0 footer-newsletter">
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
