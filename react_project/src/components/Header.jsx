import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LoginModal from './LoginModal';

const Header = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);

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
              <div className="right-widget ms-auto order-lg-3">
                <ul className="d-flex align-items-center style-none">
                  <li className="d-none d-md-block">
                    <Link to="/dashboard/employer-dashboard-submit-job" className="job-post-btn tran3s">Post Job</Link>
                  </li>
                  <li>
                    <a href="#" className="login-btn-one" onClick={(e) => { e.preventDefault(); setShowLoginModal(true); }}>
                      Login
                    </a>
                  </li>
                  <li className="d-none d-md-block ms-4">
                    <Link to="/candidates-v1" className="btn-one">Hire Top Talents</Link>
                  </li>
                </ul>
              </div>
              <nav className="navbar navbar-expand-lg p0 ms-lg-5 ms-3 order-lg-2">
                <button 
                  className="navbar-toggler d-block d-lg-none" 
                  type="button" 
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav" 
                  aria-controls="navbarNav" 
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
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
                                <img src="/images/lazy.svg" data-src="/images/icon/icon_63.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">UI/UX Design</div>
                                <div className="job-count">12k+ Jobs</div>
                              </div>
                            </Link>
                            <Link to="/job-list-v2" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/lazy.svg" data-src="/images/icon/icon_64.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Development</div>
                                <div className="job-count">7k+ Jobs</div>
                              </div>
                            </Link>
                            <Link to="/job-list-v3" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/lazy.svg" data-src="/images/icon/icon_65.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Telemarketing</div>
                                <div className="job-count">310+ Jobs</div>
                              </div>
                            </Link>
                          </div>
                          <div className="col-lg-6">
                            <Link to="/job-grid-v1" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/lazy.svg" data-src="/images/icon/icon_68.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Marketing</div>
                                <div className="job-count">420+ Jobs</div>
                              </div>
                            </Link>
                            <Link to="/job-grid-v2" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/lazy.svg" data-src="/images/icon/icon_66.svg" alt="" className="lazy-img" />
                              </div>
                              <div className="ps-3 flex-fill">
                                <div className="fw-500 text-dark">Editing</div>
                                <div className="job-count">3k+ Jobs</div>
                              </div>
                            </Link>
                            <Link to="/job-grid-v3" className="item d-flex align-items-center">
                              <div className="icon d-flex align-items-center justify-content-center rounded-circle tran3s">
                                <img src="/images/lazy.svg" data-src="/images/icon/icon_67.svg" alt="" className="lazy-img" />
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
                    <li className="nav-item dropdown dashboard-menu">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                        Dashboard
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <Link to="/dashboard/candidate-dashboard-index" className="dropdown-item" target="_blank">
                            <span>Candidate Dashboard</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/dashboard/employer-dashboard-index" className="dropdown-item" target="_blank">
                            <span>Employer Dashboard</span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                        Home
                      </a>
                      <ul className="dropdown-menu">
                        <li><Link to="/" className="dropdown-item"><span>Home 01</span></Link></li>
                        <li><Link to="/index-2" className="dropdown-item"><span>Home 02</span></Link></li>
                        <li><Link to="/index-3" className="dropdown-item"><span>Home 03</span></Link></li>
                        <li><Link to="/index-4" className="dropdown-item"><span>Home 04</span></Link></li>
                        <li><Link to="/index-5" className="dropdown-item"><span>Home 05</span></Link></li>
                        <li><Link to="/index-6" className="dropdown-item"><span>Home 06</span></Link></li>
                        <li><Link to="/index-7" className="dropdown-item"><span>Home 07</span></Link></li>
                      </ul>
                    </li>
                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                        Job
                      </a>
                      <ul className="dropdown-menu">
                        <li><Link to="/job-list-v1" className="dropdown-item"><span>Job List style -1</span></Link></li>
                        <li><Link to="/job-list-v2" className="dropdown-item"><span>Job List style -2</span></Link></li>
                        <li><Link to="/job-list-v3" className="dropdown-item"><span>Job List style -3</span></Link></li>
                        <li><Link to="/job-grid-v1" className="dropdown-item"><span>Job Grid style -1</span></Link></li>
                        <li><Link to="/job-grid-v2" className="dropdown-item"><span>Job Grid style -2</span></Link></li>
                        <li><Link to="/job-grid-v3" className="dropdown-item"><span>Job Grid style -3</span></Link></li>
                        <li><Link to="/job-details-v1" className="dropdown-item"><span>Job Details v-1</span></Link></li>
                        <li><Link to="/job-details-v2" className="dropdown-item"><span>Job Details v-2</span></Link></li>
                      </ul>
                    </li>
                    <li className="nav-item dropdown mega-dropdown-sm">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                        Explore
                      </a>
                      <ul className="dropdown-menu">
                        <li className="row gx-1">
                          <div className="col-md-4">
                            <div className="menu-column">
                              <h6 className="mega-menu-title">Candidates</h6>
                              <ul className="style-none mega-dropdown-list">
                                <li><Link to="/candidates-v1" className="dropdown-item"><span>Candidates V-1</span></Link></li>
                                <li><Link to="/candidates-v2" className="dropdown-item"><span>Candidates V-2</span></Link></li>
                                <li><Link to="/candidates-v3" className="dropdown-item"><span>Candidates V-3</span></Link></li>
                                <li><Link to="/candidates-v4" className="dropdown-item"><span>Candidates V-4</span></Link></li>
                                <li><Link to="/candidate-profile-v1" className="dropdown-item"><span>Candidates Details v-1</span></Link></li>
                                <li><Link to="/candidate-profile-v2" className="dropdown-item"><span>Candidates Details v-2</span></Link></li>
                              </ul>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="menu-column">
                              <h6 className="mega-menu-title">Company</h6>
                              <ul className="style-none mega-dropdown-list">
                                <li><Link to="/company-v1" className="dropdown-item"><span>Company V-1</span></Link></li>
                                <li><Link to="/company-v2" className="dropdown-item"><span>Company V-2</span></Link></li>
                                <li><Link to="/company-v3" className="dropdown-item"><span>Company V-3</span></Link></li>
                                <li><Link to="/company-v4" className="dropdown-item"><span>Company V-4</span></Link></li>
                                <li><Link to="/company-details" className="dropdown-item"><span>Company Details</span></Link></li>
                              </ul>
                            </div>
                          </div>
                          <div className="col-md-4">
                            <div className="menu-column">
                              <h6 className="mega-menu-title">Essential</h6>
                              <ul className="style-none mega-dropdown-list">
                                <li><Link to="/about-us" className="dropdown-item"><span>About Us</span></Link></li>
                                <li><Link to="/pricing" className="dropdown-item"><span>Pricing</span></Link></li>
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
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                        Blog
                      </a>
                      <ul className="dropdown-menu">
                        <li><Link to="/blog-v1" className="dropdown-item"><span>Blog Standard</span></Link></li>
                        <li><Link to="/blog-v2" className="dropdown-item"><span>Blog Grid</span></Link></li>
                        <li><Link to="/blog-v3" className="dropdown-item"><span>Blog Full width</span></Link></li>
                        <li><Link to="/blog-details" className="dropdown-item"><span>Blog Details</span></Link></li>
                      </ul>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/contact" role="button">Contact</Link>
                    </li>
                    <li className="d-md-none">
                      <Link to="/dashboard/employer-dashboard-submit-job" className="job-post-btn tran3s">Post Job</Link>
                    </li>
                    <li className="d-md-none">
                      <Link to="/candidates-v1" className="btn-one w-100">Hire Top Talents</Link>
                    </li>
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>
      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </>
  );
};

export default Header;
