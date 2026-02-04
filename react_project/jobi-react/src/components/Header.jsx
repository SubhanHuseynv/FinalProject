import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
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
                    <Link to="/candidates-v1" className="btn-one">Hire Top Talents</Link>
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
                            <Link to="/job-list-v1" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/icon/icon_63.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">UI/UX Design</div>
                                <div className="job-count">12k+ Jobs</div>
                              </div>
                            </Link>
                            <Link to="/job-list-v1" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/icon/icon_64.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Development</div>
                                <div className="job-count">7k+ Jobs</div>
                              </div>
                            </Link>
                            <Link to="/job-list-v1" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/icon/icon_65.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Telemarketing</div>
                                <div className="job-count">310+ Jobs</div>
                              </div>
                            </Link>
                          </div>
                          <div className="col-lg-6">
                            <Link to="/job-grid-v3" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/icon/icon_68.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Marketing</div>
                                <div className="job-count">420+ Jobs</div>
                              </div>
                            </Link>
                            <Link to="/job-grid-v3" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/icon/icon_66.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Editing</div>
                                <div className="job-count">3k+ Jobs</div>
                              </div>
                            </Link>
                            <Link to="/job-grid-v3" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/icon/icon_67.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Finance Accounting</div>
                                <div className="job-count">150+ Jobs</div>
                              </div>
                            </Link>
                          </div>
                        </li>
                        <li>
                          <Link to="/job-list-v1" className="explore-all-btn d-flex align-items-center justify-content-between tran3s">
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
                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">Job
                      </a>
                      <ul className="dropdown-menu">
                        <li><Link to="/job-list-v1" className="dropdown-item"><span>Job List style -1</span></Link></li>
                        <li><Link to="/job-grid-v3" className="dropdown-item"><span>Job Grid style -3</span></Link></li>
                        <li><Link to="/job-details-v1" className="dropdown-item"><span>Job Details v-1</span></Link></li>
                      </ul>
                    </li>
                    <li className="nav-item dropdown mega-dropdown-sm">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">Explore
                      </a>
                      <ul className="dropdown-menu">
                        <li className="row gx-1">
                          <div className="col-md-4">
                            <div className="menu-column">
                              <h6 className="mega-menu-title">Candidates</h6>
                              <ul className="style-none mega-dropdown-list">
                                <li><Link to="/candidates-v1" className="dropdown-item"><span>Candidates V-1</span></Link></li>
                                <li><Link to="/candidate-profile-v1" className="dropdown-item"><span>Candidates Details v-1</span></Link></li>
                              </ul>
                            </div> 
                          </div>
                          <div className="col-md-4">
                            <div className="menu-column">
                              <h6 className="mega-menu-title">Company</h6>
                              <ul className="style-none mega-dropdown-list">
                                <li><Link to="/company-v2" className="dropdown-item"><span>Company V-2</span></Link></li>
                                <li><Link to="/company-details" className="dropdown-item"><span>Company Details</span></Link></li>
                              </ul>
                            </div> 
                          </div>
                          <div className="col-md-4">
                            <div className="menu-column">
                              <h6 className="mega-menu-title">Essential</h6>
                              <ul className="style-none mega-dropdown-list">
                                <li><Link to="/about-us" className="dropdown-item"><span>About Us</span></Link></li>
                                <li><Link to="/faq" className="dropdown-item"><span>Faq's</span></Link></li>
                                <li><Link to="/signup" className="dropdown-item"><span>Register</span></Link></li>
                                <li><Link to="/404" className="dropdown-item"><span>404 Error</span></Link></li>
                              </ul>
                            </div> 
                          </div>
                        </li>
                      </ul>
                    </li>
                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                        data-bs-auto-close="outside" aria-expanded="false">Blog
                      </a>
                      <ul className="dropdown-menu">
                        <li><Link to="/blog-v1" className="dropdown-item"><span>Blog Standard</span></Link></li>
                        <li><Link to="/blog-details" className="dropdown-item"><span>Blog Details</span></Link></li>
                      </ul>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/contact" role="button">Contact</Link>
                    </li>
                    <li className="d-md-none"><a href="#" className="job-post-btn tran3s" onClick={openLoginModal}>Post Job</a></li>
                    <li className="d-md-none"><Link to="/candidates-v1" className="btn-one w-100">Hire Top Talents</Link></li>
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
