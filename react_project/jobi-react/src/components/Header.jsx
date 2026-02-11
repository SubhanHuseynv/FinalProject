import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const BASE_URL = "http://localhost:5183";

// Smart mapping for icons, colors and groups based on keywords - GREEN THEME
const getCategoryStyle = (name) => {
  const lowerName = name.toLowerCase();
  
  if (lowerName.includes('developer') || lowerName.includes('software') || lowerName.includes('engineer')) {
    return { icon: 'bi-code-slash', color: '#005500', bg: 'rgba(0, 85, 0, 0.1)' };
  }
  if (lowerName.includes('design') || lowerName.includes('ui') || lowerName.includes('ux') || lowerName.includes('art')) {
    return { icon: 'bi-palette', color: '#2E8B57', bg: 'rgba(46, 139, 87, 0.1)' };
  }
  if (lowerName.includes('market') || lowerName.includes('sales') || lowerName.includes('business')) {
    return { icon: 'bi-graph-up-arrow', color: '#3CB371', bg: 'rgba(60, 179, 113, 0.1)' };
  }
  if (lowerName.includes('data') || lowerName.includes('analyst')) {
    return { icon: 'bi-bar-chart-fill', color: '#228B22', bg: 'rgba(34, 139, 34, 0.1)' };
  }
  if (lowerName.includes('manager') || lowerName.includes('lead')) {
    return { icon: 'bi-people-fill', color: '#006400', bg: 'rgba(0, 100, 0, 0.1)' };
  }
  if (lowerName.includes('support') || lowerName.includes('help')) {
    return { icon: 'bi-headset', color: '#66CDAA', bg: 'rgba(102, 205, 170, 0.1)' };
  }
  
  // Default
  return { icon: 'bi-briefcase', color: '#556B2F', bg: 'rgba(85, 107, 47, 0.1)' };
};

const Header = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Categories?page=1&take=6`);
        if (response.ok) {
          const data = await response.json();
          // Map styles to categories
          const styledCategories = data.map(cat => ({
            ...cat,
            style: getCategoryStyle(cat.name)
          }));
          setCategories(styledCategories);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    fetchCategories();
  }, []);

  const openRegisterModal = (e) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
      const loginEl = document.getElementById('loginModal');
      if (loginEl) {
        const lm = window.bootstrap.Modal.getOrCreateInstance(loginEl);
        lm.hide();
      }
      const regEl = document.getElementById('registerModal');
      if (regEl) {
        window.bootstrap.Modal.getOrCreateInstance(regEl).show();
      }
    }
  };
  const openLoginModal = (e) => {
    e.preventDefault();
    if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
      const regEl = document.getElementById('registerModal');
      if (regEl) {
        const rm = window.bootstrap.Modal.getOrCreateInstance(regEl);
        rm.hide();
      }
      const loginEl = document.getElementById('loginModal');
      if (loginEl) {
        window.bootstrap.Modal.getOrCreateInstance(loginEl).show();
      }
    }
  };
  const preserveBlogScroll = () => {
    if (typeof window !== 'undefined') {
      const y = String(window.scrollY || 0);
      sessionStorage.setItem('scroll:/blog-v1', y);
      sessionStorage.setItem('blogV1ScrollTop', y);
    }
  };
  return (
    <>
      <header className="theme-main-menu menu-overlay menu-style-one sticky-menu">
        <div className="inner-content position-relative">
          <div className="top-header">
            <div className="d-flex align-items-center">
              <div className="logo order-lg-0">
                <Link to="/" className="d-flex align-items-center">
                  <img src="/images/logo/logo_01.png" alt="" />
                </Link>
              </div>
              {/* logo */}
              <div className="right-widget ms-auto order-lg-3">
                <ul className="d-flex align-items-center style-none">
                  <li className="d-none d-md-block">
                    <a href="#" className="job-post-btn tran3s" onClick={openLoginModal}>Post Job</a>
                  </li>
                  <li>
                    <a href="#" className="login-btn-one" data-bs-toggle="modal" data-bs-target="#loginModal">Login</a>
                  </li>
                  <li className="d-none d-md-block ms-4">
                    <a href="#" className="btn-one" onClick={openLoginModal}>Hire Top Talents</a>
                  </li>
                </ul>
              </div> {/* /.right-widget */}
              <nav className="navbar navbar-expand-lg p0 ms-lg-5 ms-3 order-lg-2">
                <button className="navbar-toggler d-block d-lg-none" type="button" data-bs-toggle="collapse"
                  data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false"
                  aria-label="Toggle navigation">
                  <span></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                  <ul className="navbar-nav align-items-lg-center">
                    <li className="d-block d-lg-none">
                      <div className="logo">
                        <Link to="/" className="d-block">
                          <img src="/images/logo/logo_01.png" alt="" width="100" />
                        </Link>
                      </div>
                    </li>
                    <li className="nav-item dropdown category-btn mega-dropdown-sm">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                        <i className="bi bi-grid-fill"></i> Category
                      </a>
                      <ul className="dropdown-menu category-dropdown">
                        <li className="row gx-0">
                          <div className="col-lg-6">
                            {categories.slice(0, 3).map((cat) => (
                               <Link to={`/job-grid-v3?categoryId=${cat.id}`} className="item d-flex align-items-center" key={cat.id}>
                                 <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s" style={{backgroundColor: cat.style.bg, overflow: 'hidden'}}>
                                    {cat.image ? (
                                      <img 
                                        src={`${BASE_URL}/assets/images/jobCategories/${cat.image}`} 
                                        alt={cat.name} 
                                        className="lazy-img" 
                                        style={{width: '100%', height: '100%', objectFit: 'cover'}}
                                        onError={(e) => {
                                          e.target.style.display = 'none';
                                          e.target.nextSibling.style.display = 'block';
                                        }}
                                      />
                                    ) : null}
                                    <i 
                                      className={`bi ${cat.style.icon}`} 
                                      style={{
                                        color: cat.style.color, 
                                        fontSize: '20px',
                                        display: cat.image ? 'none' : 'block'
                                      }}
                                    ></i>
                                 </div>
                                 <div className="ps-3 flex-fill" style={{minWidth: 0}}>
                                   <div className="fw-500 text-dark text-truncate">{cat.name}</div>
                                   <div className="job-count">{cat.jobCount} Jobs</div>
                                 </div>
                               </Link>
                             ))}
                          </div>
                          <div className="col-lg-6">
                            {categories.slice(3, 6).map((cat) => (
                               <Link to={`/job-grid-v3?categoryId=${cat.id}`} className="item d-flex align-items-center" key={cat.id}>
                                 <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s" style={{backgroundColor: cat.style.bg, overflow: 'hidden'}}>
                                    {cat.image ? (
                                      <img 
                                        src={`${BASE_URL}/assets/images/jobCategories/${cat.image}`} 
                                        alt={cat.name} 
                                        className="lazy-img" 
                                        style={{width: '100%', height: '100%', objectFit: 'cover'}}
                                        onError={(e) => {
                                          e.target.style.display = 'none';
                                          e.target.nextSibling.style.display = 'block';
                                        }}
                                      />
                                    ) : null}
                                    <i 
                                      className={`bi ${cat.style.icon}`} 
                                      style={{
                                        color: cat.style.color, 
                                        fontSize: '20px',
                                        display: cat.image ? 'none' : 'block'
                                      }}
                                    ></i>
                                 </div>
                                 <div className="ps-3 flex-fill" style={{minWidth: 0}}>
                                   <div className="fw-500 text-dark text-truncate">{cat.name}</div>
                                   <div className="job-count">{cat.jobCount} Jobs</div>
                                 </div>
                               </Link>
                             ))}
                          </div>
                        </li>
                        <li>
                          <Link to="/job-categories" className="explore-all-btn d-flex align-items-center justify-content-between tran3s">
                            <span className="fw-500">Explore all fields</span>
                            <span className="icon"><i className="bi bi-chevron-right"></i></span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    {typeof window !== 'undefined' && localStorage.getItem('isAuthenticated') === 'true' && (
                      <li className="nav-item dropdown dashboard-menu">
                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                          data-bs-auto-close="outside" aria-expanded="false">Dashboard
                        </a>
                        <ul className="dropdown-menu">
                          <li><a href="#" className="dropdown-item" target="_blank"><span>Candidate Dashboard</span></a></li>
                          <li><a href="#" className="dropdown-item" target="_blank"><span>Employer Dashboard</span></a></li>
                        </ul>
                      </li>
                    )}
                    <li className="nav-item">
                      <Link className="nav-link" to="/" role="button">Home</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/job-grid-v3" role="button" onClick={preserveBlogScroll}>Job</Link>
                    </li>
                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">Explore
                      </a>
                      <ul className="dropdown-menu">
                        <li><span className="dropdown-header text-uppercase fw-bold text-secondary" style={{fontSize: '12px', letterSpacing: '1px'}}>Jobs</span></li>
                        <li><Link to="/job-grid-v3" className="dropdown-item fw-500" style={{fontSize: '16px'}}>Browse Jobs</Link></li>
                        <li><Link to="/job-categories" className="dropdown-item fw-500" style={{fontSize: '16px'}}>Job Categories</Link></li>
                        <li><div className="dropdown-divider"></div></li>
                        <li><span className="dropdown-header text-uppercase fw-bold text-secondary" style={{fontSize: '12px', letterSpacing: '1px'}}>Companies</span></li>
                        <li><Link to="/company-v2" className="dropdown-item fw-500" style={{fontSize: '16px'}}>Browse Companies</Link></li>
                        <li><div className="dropdown-divider"></div></li>
                        <li><span className="dropdown-header text-uppercase fw-bold text-secondary" style={{fontSize: '12px', letterSpacing: '1px'}}>Candidates</span></li>
                        <li><Link to="/candidates-v1" className="dropdown-item fw-500" style={{fontSize: '16px'}}>Browse Candidates <span className="text-danger ms-1" style={{fontSize: '12px'}}>(Preview)</span></Link></li>
                      </ul>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/blog-v1" role="button">Blog</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/contact" role="button">Contact</Link>
                    </li>
                    <li className="d-md-none"><a href="#" className="job-post-btn tran3s" onClick={openLoginModal}>Post Job</a></li>
                    <li className="d-md-none"><a href="#" className="btn-one w-100" onClick={openLoginModal}>Hire Top Talents</a></li>
                  </ul>
                </div>
              </nav>
            </div>
          </div> {/* /.top-header */}
        </div> {/* /.inner-content */}
      </header> 

      {/* Modal */}
      <div className="modal fade" id="loginModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-fullscreen modal-dialog-centered">
          <div className="container">
            <div className="user-data-form modal-content">
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              <div className="text-center">
                <h2>Hi, Welcome Back!</h2>
                <p>Still don't have an account? <Link to="/signup" onClick={openRegisterModal}>Sign up</Link></p>
              </div>
              <div className="form-wrapper m-auto">
                <form action="#" className="mt-10">
                  <div className="row">
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>Email*</label>
                        <input type="email" placeholder="rshdkabir@gmail.com" />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-20">
                        <label>Password*</label>
                        <input type="password" placeholder="Enter Password" className="pass_log_id" />
                        <span className="placeholder_icon"><span className="passVicon"><img src="/images/icon/icon_60.svg" alt="" /></span></span>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="agreement-checkbox d-flex justify-content-between align-items-center">
                        <div>
                          <input type="checkbox" id="remember" />
                          <label htmlFor="remember">Keep me logged in</label>
                        </div>
                        <a href="#">Forget Password?</a>
                      </div> 
                    </div>
                    <div className="col-12">
                      <button className="btn-eleven fw-500 tran3s d-block mt-20">Login</button>
                    </div>
                  </div>
                </form>
                <div className="d-flex align-items-center mt-30 mb-10">
                  <div className="line"></div>
                  <span className="pe-3 ps-3">OR</span>
                  <div className="line"></div>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <a href="#" className="social-use-btn d-flex align-items-center justify-content-center tran3s w-100 mt-10">
                      <img src="/images/icon/google.png" alt="" />
                      <span className="ps-2">Login with Google</span>
                    </a>
                  </div>
                  <div className="col-md-6">
                    <a href="#" className="social-use-btn d-flex align-items-center justify-content-center tran3s w-100 mt-10">
                      <img src="/images/icon/facebook.png" alt="" />
                      <span className="ps-2">Login with Facebook</span>
                    </a>
                  </div>
                </div>
                <p className="text-center mt-10">Don't have an account? <Link to="/signup" className="fw-500" onClick={openRegisterModal}>Sign up</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="registerModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-fullscreen modal-dialog-centered">
          <div className="container">
            <div className="user-data-form modal-content">
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              <div className="text-center">
                <h2>Create Account</h2>
              </div>
              <div className="form-wrapper m-auto">
                <ul className="nav nav-tabs border-0 w-100 mt-30" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#regFc1" role="tab">Candidates</button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button className="nav-link" data-bs-toggle="tab" data-bs-target="#regFc2" role="tab">Employer</button>
                  </li>
                </ul>
                <div className="tab-content mt-40">
                  <div className="tab-pane fade show active" role="tabpanel" id="regFc1">
                    <form action="#">
                      <div className="row">
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Name*</label>
                            <input type="text" placeholder="Rashed Kabir" />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Email*</label>
                            <input type="email" placeholder="rshdkabir@gmail.com" />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-20">
                            <label>Password*</label>
                            <input type="password" placeholder="Enter Password" className="pass_log_id" />
                            <span className="placeholder_icon"><span className="passVicon"><img src="/images/icon/icon_60.svg" alt="" /></span></span>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="agreement-checkbox d-flex justify-content-between align-items-center">
                            <div>
                              <input type="checkbox" id="remember_reg1" />
                              <label htmlFor="remember_reg1">By hitting the "Register" button, you agree to the <a href="#">Terms conditions</a> & <a href="#">Privacy Policy</a></label>
                            </div>
                          </div> 
                        </div>
                        <div className="col-12">
                          <button className="btn-eleven fw-500 tran3s d-block mt-20">Register</button>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div className="tab-pane fade" role="tabpanel" id="regFc2">
                    <form action="#">
                      <div className="row">
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Name*</label>
                            <input type="text" placeholder="Zubayer Hasan" />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Email*</label>
                            <input type="email" placeholder="zubayerhasan@gmail.com" />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-20">
                            <label>Password*</label>
                            <input type="password" placeholder="Enter Password" className="pass_log_id" />
                            <span className="placeholder_icon"><span className="passVicon"><img src="/images/icon/icon_60.svg" alt="" /></span></span>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="agreement-checkbox d-flex justify-content-between align-items-center">
                            <div>
                              <input type="checkbox" id="remember_reg2" />
                              <label htmlFor="remember_reg2">By hitting the "Register" button, you agree to the <a href="#">Terms conditions</a> & <a href="#">Privacy Policy</a></label>
                            </div>
                          </div> 
                        </div>
                        <div className="col-12">
                          <button className="btn-eleven fw-500 tran3s d-block mt-20">Register</button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
                <div className="d-flex align-items-center mt-30 mb-10">
                  <div className="line"></div>
                  <span className="pe-3 ps-3">OR</span>
                  <div className="line"></div>
                </div>
                <div className="row">
                  <div className="col-sm-6">
                    <a href="#" className="social-use-btn d-flex align-items-center justify-content-center tran3s w-100 mt-10">
                      <img src="/images/icon/google.png" alt="" />
                      <span className="ps-2">Signup with Google</span>
                    </a>
                  </div>
                  <div className="col-sm-6">
                    <a href="#" className="social-use-btn d-flex align-items-center justify-content-center tran3s w-100 mt-10">
                      <img src="/images/icon/facebook.png" alt="" />
                      <span className="ps-2">Signup with Facebook</span>
                    </a>
                  </div>
                </div>
                <p className="text-center mt-10">Have an account? <a href="#" className="fw-500" onClick={openLoginModal}>Sign In</a></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
