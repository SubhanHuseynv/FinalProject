import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { login, registerCandidate, registerEmployer, isAuthenticated, logout, getUsername, getUserRole, getUserId, setUsername, clearAuth, isAdminOnly, getDashboardRole } from '../api/authService';
import { updateUserProfile, deleteUser } from '../api/api';
import { API_BASE } from '../api/config';

const BASE_URL = API_BASE;

const getCategoryImageUrl = (cat) => {
  const url = cat?.secureUrl ?? cat?.SecureUrl ?? cat?.image;
  if (!url) return null;
  if (String(url).startsWith('http')) return url;
  return `${BASE_URL}/assets/images/jobCategories/${url}`;
};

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
  
  return { icon: 'bi-briefcase', color: '#556B2F', bg: 'rgba(85, 107, 47, 0.1)' };
};

const Header = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [authState, setAuthState] = useState(isAuthenticated());
  const [userRole, setUserRole] = useState(getUserRole());
  const [loginForm, setLoginForm] = useState({ usernameOrEmail: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [loginNotice, setLoginNotice] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [regCandidate, setRegCandidate] = useState({ name: '', surname: '', username: '', email: '', password: '', confirmPassword: '', headline: '', bio: '', profile: null });
  const [regEmployer, setRegEmployer] = useState({ name: '', username: '', email: '', password: '', confirmPassword: '', bio: '', countryId: '', cityId: '', employeeSize: '', profile: null });
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [regError, setRegError] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegCandidatePassword, setShowRegCandidatePassword] = useState(false);
  const [showRegCandidateConfirmPassword, setShowRegCandidateConfirmPassword] = useState(false);
  const [showRegEmployerPassword, setShowRegEmployerPassword] = useState(false);
  const [showRegEmployerConfirmPassword, setShowRegEmployerConfirmPassword] = useState(false);
  const [changeUsernameForm, setChangeUsernameForm] = useState({ currentUsername: '', password: '', newUsername: '' });
  const [changeUsernameError, setChangeUsernameError] = useState('');
  const [changeUsernameSuccess, setChangeUsernameSuccess] = useState('');
  const [changeUsernameLoading, setChangeUsernameLoading] = useState(false);
  const [showChangeUsernamePassword, setShowChangeUsernamePassword] = useState(false);
  const [changePasswordForm, setChangePasswordForm] = useState({ username: '', password: '', newPassword: '' });
  const [changePasswordError, setChangePasswordError] = useState('');
  const [changePasswordSuccess, setChangePasswordSuccess] = useState('');
  const [changePasswordLoading, setChangePasswordLoading] = useState(false);
  const [showChangePasswordPassword, setShowChangePasswordPassword] = useState(false);
  const [showChangePasswordNewPassword, setShowChangePasswordNewPassword] = useState(false);
  const [deleteAccountForm, setDeleteAccountForm] = useState({ username: '', password: '' });
  const [deleteAccountError, setDeleteAccountError] = useState('');
  const [deleteAccountLoading, setDeleteAccountLoading] = useState(false);
  const [showDeleteAccountPassword, setShowDeleteAccountPassword] = useState(false);

  useEffect(() => {
    const onAuthChange = () => {
      setAuthState(isAuthenticated());
      setUserRole(getUserRole());
    };
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError('');
    setLoginLoading(true);
    try {
      await login(loginForm.usernameOrEmail, loginForm.password);
      document.getElementById('loginModal') && window.bootstrap?.Modal.getOrCreateInstance(document.getElementById('loginModal')).hide();
      setLoginForm({ usernameOrEmail: '', password: '' });
      setLoginNotice('');
    } catch (err) {
      setLoginError(err.message || 'Login failed');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegCandidate = async (e) => {
    e.preventDefault();
    setRegError('');
    if (regCandidate.password !== regCandidate.confirmPassword) {
      setRegError('Password and Confirm Password must match.');
      return;
    }
    setRegLoading(true);
    try {
      await registerCandidate(regCandidate);
      document.getElementById('registerModal') && window.bootstrap?.Modal.getOrCreateInstance(document.getElementById('registerModal')).hide();
      setRegCandidate({ name: '', surname: '', username: '', email: '', password: '', confirmPassword: '', headline: '', bio: '', profile: null });
      setRegError('');
      setLoginNotice('Registration successful. We sent a verification email. Please confirm your email before signing in.');
      openLoginModal({ preventDefault: () => {} });
    } catch (err) {
      setRegError(err.message || 'Registration failed');
    } finally {
      setRegLoading(false);
    }
  };

  const handleRegEmployer = async (e) => {
    e.preventDefault();
    setRegError('');
    if (regEmployer.password !== regEmployer.confirmPassword) {
      setRegError('Password and Confirm Password must match');
      return;
    }
    const countryId = Number(regEmployer.countryId) || 0;
    const cityId = Number(regEmployer.cityId) || 0;
    const employeeSize = Number(regEmployer.employeeSize) || 0;
    if (countryId <= 0) {
      setRegError('Please select a country');
      return;
    }
    if (cityId <= 0) {
      setRegError('Please select a city');
      return;
    }
    if (employeeSize <= 0) {
      setRegError('Please select employer size');
      return;
    }
    setRegLoading(true);
    try {
      await registerEmployer({ ...regEmployer, cityId, employeeSize });
      document.getElementById('registerModal') && window.bootstrap?.Modal.getOrCreateInstance(document.getElementById('registerModal')).hide();
      setRegEmployer({ name: '', username: '', email: '', password: '', confirmPassword: '', bio: '', countryId: '', cityId: '', employeeSize: '', profile: null });
      setCities([]);
      setRegError('');
      setLoginNotice('Registration successful. We sent a verification email. Please confirm your email before signing in.');
      openLoginModal({ preventDefault: () => {} });
    } catch (err) {
      setRegError(err.message || 'Registration failed');
    } finally {
      setRegLoading(false);
    }
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
  };

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const res = await fetch(`${BASE_URL}/Countries`);
        if (res.ok) setCountries(await res.json().then(d => Array.isArray(d) ? d : []));
      } catch {
        setCountries([]);
      }
    };
    fetchCountries();
  }, []);

  useEffect(() => {
    const fetchCitiesByCountry = async () => {
      const countryId = Number(regEmployer.countryId) || 0;
      if (countryId <= 0) {
        setCities([]);
        return;
      }
      try {
        const res = await fetch(`${BASE_URL}/Cities?countryId=${countryId}`);
        if (res.ok) setCities(await res.json().then(d => Array.isArray(d) ? d : []));
        else setCities([]);
      } catch {
        setCities([]);
      }
    };
    fetchCitiesByCountry();
  }, [regEmployer.countryId]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Categories?page=1&take=6`);
        if (response.ok) {
          const data = await response.json();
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
    setRegError('');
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
    e?.preventDefault?.();
    setLoginError('');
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
  const openForgotPassword = (e) => {
    e?.preventDefault?.();
    const loginEl = document.getElementById('loginModal');
    if (loginEl && window.bootstrap?.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(loginEl).hide();
    }
    navigate('/forgot-password');
  };
  const openChangeUsernameModal = (e) => {
    e?.preventDefault?.();
    setChangeUsernameForm({ currentUsername: getUsername() || '', password: '', newUsername: '' });
    setChangeUsernameError('');
    if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
      const el = document.getElementById('changeUsernameModal');
      if (el) {
        window.bootstrap.Modal.getOrCreateInstance(el).show();
      }
    }
  };
  const handleChangeUsername = async (e) => {
    e.preventDefault();
    setChangeUsernameError('');
    const { currentUsername, password, newUsername } = changeUsernameForm;
    if (currentUsername?.trim() !== getUsername()) {
      setChangeUsernameError('Current username does not match your account.');
      return;
    }
    const userId = getUserId();
    if (!userId) {
      setChangeUsernameError('Session expired. Please log in again.');
      return;
    }
    setChangeUsernameLoading(true);
    try {
      await updateUserProfile(userId, { username: newUsername.trim(), oldPassword: password });
      setUsername(newUsername.trim());
      document.getElementById('changeUsernameModal') && window.bootstrap?.Modal.getOrCreateInstance(document.getElementById('changeUsernameModal')).hide();
      setChangeUsernameForm({ currentUsername: '', password: '', newUsername: '' });
      setChangeUsernameSuccess('Username updated successfully.');
      setTimeout(() => setChangeUsernameSuccess(''), 3000);
    } catch (err) {
      setChangeUsernameError(err.message || 'Failed to update username');
    } finally {
      setChangeUsernameLoading(false);
    }
  };
  const openChangePasswordModal = (e) => {
    e?.preventDefault?.();
    setChangePasswordForm({ username: getUsername() || '', password: '', newPassword: '' });
    setChangePasswordError('');
    if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
      const el = document.getElementById('changePasswordModal');
      if (el) {
        window.bootstrap.Modal.getOrCreateInstance(el).show();
      }
    }
  };
  const handleChangePassword = async (e) => {
    e.preventDefault();
    setChangePasswordError('');
    const { username, password, newPassword } = changePasswordForm;
    if (username?.trim() !== getUsername()) {
      setChangePasswordError('Username does not match your account.');
      return;
    }
    const userId = getUserId();
    if (!userId) {
      setChangePasswordError('Session expired. Please log in again.');
      return;
    }
    setChangePasswordLoading(true);
    try {
      await updateUserProfile(userId, { password: newPassword.trim(), oldPassword: password });
      document.getElementById('changePasswordModal') && window.bootstrap?.Modal.getOrCreateInstance(document.getElementById('changePasswordModal')).hide();
      setChangePasswordForm({ username: '', password: '', newPassword: '' });
      setChangePasswordSuccess('Password updated successfully.');
      setTimeout(() => setChangePasswordSuccess(''), 3000);
    } catch (err) {
      setChangePasswordError(err.message || 'Failed to update password');
    } finally {
      setChangePasswordLoading(false);
    }
  };
  const openDeleteAccountModal = (e) => {
    e?.preventDefault?.();
    setDeleteAccountForm({ username: getUsername() || '', password: '' });
    setDeleteAccountError('');
    if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
      const el = document.getElementById('deleteAccountModal');
      if (el) {
        window.bootstrap.Modal.getOrCreateInstance(el).show();
      }
    }
  };
  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    setDeleteAccountError('');
    const { username, password } = deleteAccountForm;
    if (!username?.trim() || !password) {
      setDeleteAccountError('Username and password are required.');
      return;
    }
    setDeleteAccountLoading(true);
    try {
      await deleteUser({ usernameOrEmail: username.trim(), password });
      document.getElementById('deleteAccountModal') && window.bootstrap?.Modal.getOrCreateInstance(document.getElementById('deleteAccountModal')).hide();
      clearAuth();
      window.location.href = '/';
    } catch (err) {
      setDeleteAccountError(err.message || 'Failed to delete account');
    } finally {
      setDeleteAccountLoading(false);
    }
  };
  const preserveBlogScroll = () => {
    if (typeof window !== 'undefined') {
      const y = String(window.scrollY || 0);
      sessionStorage.setItem('scroll:/blog', y);
      sessionStorage.setItem('blogV1ScrollTop', y);
    }
  };

  const dashboardRole = getDashboardRole() || userRole;
  const isEmployer = authState && dashboardRole === 'Employer';
  const isCandidate = authState && dashboardRole === 'Candidate';
  return (
    <>
      {(changeUsernameSuccess || changePasswordSuccess) && (
        <div className="alert alert-success alert-dismissible fade show m-0 rounded-0 border-0" role="alert" style={{ borderRadius: 0 }}>
          {changeUsernameSuccess || changePasswordSuccess}
          <button type="button" className="btn-close" onClick={() => { setChangeUsernameSuccess(''); setChangePasswordSuccess(''); }} aria-label="Close"></button>
        </div>
      )}
      <header className="theme-main-menu menu-overlay menu-style-one sticky-menu">
        <div className="inner-content position-relative">
          <div className="top-header">
            <div className="d-flex align-items-center">
              <div className="logo order-lg-0">
                <Link to="/jobs" className="d-flex align-items-center">
                  <img src="/images/logo/logo_01.png" alt="" />
                </Link>
              </div>
              <div className="right-widget ms-auto order-lg-3">
                <ul className="d-flex align-items-center style-none">
                  {!authState ? (
                    <>
                      <li className="d-none d-md-block">
                        <a href="#" className="job-post-btn tran3s" onClick={openLoginModal}>Post Job</a>
                      </li>
                      <li>
                        <a href="#" className="login-btn-one" data-bs-toggle="modal" data-bs-target="#loginModal">Login</a>
                      </li>
                      <li className="d-none d-md-block ms-4">
                        <a href="#" className="btn-one" onClick={openLoginModal}>Hire Top Talents</a>
                      </li>
                    </>
                  ) : isEmployer ? (
                    <>
                      <li className="d-none d-md-block">
                        <Link to="/dashboard/submit-job" className="job-post-btn tran3s">Post Job</Link>
                      </li>
                      <li className="d-none d-md-block ms-4">
                        <Link to="/candidates" className="btn-one">Hire Top Talents</Link>
                      </li>
                    </>
                  ) : isAdminOnly() ? (
                    <li className="d-none d-md-block">
                      <Link to="/admin" className="btn-one">Admin Panel</Link>
                    </li>
                  ) : (
                    <li className="d-none d-md-block">
                      <Link to="/jobs" className="job-post-btn tran3s">Find a Job</Link>
                    </li>
                  )}
                </ul>
              </div>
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
                        <Link to="/jobs" className="d-block">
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
                               <Link to={`/jobs?categoryId=${cat.id}`} className="item d-flex align-items-center" key={cat.id}>
                                 <div className="icon category-icon-circle d-flex align-items-center justify-content-center rounded-circle tran3s" style={{backgroundColor: cat.style.bg}}>
                                    {getCategoryImageUrl(cat) ? (
                                      <img 
                                        src={getCategoryImageUrl(cat)} 
                                        alt={cat.name} 
                                        className="lazy-img category-icon-img"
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
                                        display: getCategoryImageUrl(cat) ? 'none' : 'block'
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
                               <Link to={`/jobs?categoryId=${cat.id}`} className="item d-flex align-items-center" key={cat.id}>
                                 <div className="icon category-icon-circle d-flex align-items-center justify-content-center rounded-circle tran3s" style={{backgroundColor: cat.style.bg}}>
                                    {getCategoryImageUrl(cat) ? (
                                      <img 
                                        src={getCategoryImageUrl(cat)} 
                                        alt={cat.name} 
                                        className="lazy-img category-icon-img"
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
                                        display: getCategoryImageUrl(cat) ? 'none' : 'block'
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
                          <Link to="/jobs/categories" className="explore-all-btn d-flex align-items-center justify-content-between tran3s">
                            <span className="fw-500">Explore all fields</span>
                            <span className="icon"><i className="bi bi-chevron-right"></i></span>
                          </Link>
                        </li>
                      </ul>
                    </li>
                    {authState && !isAdminOnly() && (
                      <li className="nav-item dropdown dashboard-menu">
                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                          data-bs-auto-close="outside" aria-expanded="false">Profile
                        </a>
                        <ul className="dropdown-menu">
                          <li><Link to="/dashboard/profile" className="dropdown-item"><span>My Profile</span></Link></li>
                          <li><a href="#" className="dropdown-item text-danger" onClick={handleLogout}><span>Logout</span></a></li>
                        </ul>
                      </li>
                    )}
                    <li className="nav-item">
                      <Link className="nav-link" to="/jobs" role="button" onClick={preserveBlogScroll}>Job</Link>
                    </li>
                    <li className="nav-item dropdown">
                      <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">Explore
                      </a>
                      <ul className="dropdown-menu">
                        <li><span className="dropdown-header text-uppercase fw-bold text-secondary" style={{fontSize: '12px', letterSpacing: '1px'}}>Jobs</span></li>
                        <li><Link to="/jobs" className="dropdown-item fw-500" style={{fontSize: '16px'}}>Browse Jobs</Link></li>
                        <li><Link to="/jobs/categories" className="dropdown-item fw-500" style={{fontSize: '16px'}}>Job Categories</Link></li>
                        <li><div className="dropdown-divider"></div></li>
                        <li><span className="dropdown-header text-uppercase fw-bold text-secondary" style={{fontSize: '12px', letterSpacing: '1px'}}>Companies</span></li>
                        <li><Link to="/companies" className="dropdown-item fw-500" style={{fontSize: '16px'}}>Browse Companies</Link></li>
                        {userRole !== 'Candidate' && (
                          <>
                            <li><div className="dropdown-divider"></div></li>
                            <li><span className="dropdown-header text-uppercase fw-bold text-secondary" style={{fontSize: '12px', letterSpacing: '1px'}}>Candidates</span></li>
                            <li><Link to="/candidates" className="dropdown-item fw-500" style={{fontSize: '16px'}}>Browse Candidates</Link></li>
                          </>
                        )}
                      </ul>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/blog" role="button">Blog</Link>
                    </li>
                    {authState && (
                      <li className="nav-item dropdown">
                        <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown"
                          data-bs-auto-close="outside" aria-expanded="false">
                          <i className="bi bi-gear me-1"></i> Settings
                        </a>
                        <ul className="dropdown-menu">
                          {isAdminOnly() && (
                            <>
                              <li><Link to="/admin" className="dropdown-item"><i className="bi bi-speedometer2 me-2"></i>Admin Panel</Link></li>
                              <li><hr className="dropdown-divider" /></li>
                            </>
                          )}
                          <li><a href="#" className="dropdown-item" onClick={openChangeUsernameModal}><i className="bi bi-person-badge me-2"></i>Change Username</a></li>
                          <li><a href="#" className="dropdown-item" onClick={openChangePasswordModal}><i className="bi bi-key me-2"></i>Change Password</a></li>
                          <li><hr className="dropdown-divider" /></li>
                          <li><a href="#" className="dropdown-item text-danger" onClick={openDeleteAccountModal}><i className="bi bi-trash me-2"></i>Delete Account</a></li>
                          {isAdminOnly() && (
                            <>
                              <li><hr className="dropdown-divider" /></li>
                              <li><a href="#" className="dropdown-item text-danger" onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i>Logout</a></li>
                            </>
                          )}
                        </ul>
                      </li>
                    )}
                    {!authState ? (
                      <>
                        <li className="d-md-none"><a href="#" className="job-post-btn tran3s" onClick={openLoginModal}>Post Job</a></li>
                        <li className="d-md-none"><a href="#" className="btn-one w-100" onClick={openLoginModal}>Hire Top Talents</a></li>
                      </>
                    ) : isEmployer ? (
                      <>
                        <li className="d-md-none"><Link to="/dashboard/submit-job" className="job-post-btn tran3s">Post Job</Link></li>
                        <li className="d-md-none"><Link to="/candidates" className="btn-one w-100">Hire Top Talents</Link></li>
                      </>
                    ) : isCandidate ? (
                      <li className="d-md-none"><Link to="/jobs" className="job-post-btn tran3s">Find a Job</Link></li>
                    ) : isAdminOnly() ? (
                      <li className="d-md-none"><Link to="/admin" className="btn-one w-100">Admin Panel</Link></li>
                    ) : (
                      <li className="d-md-none"><Link to="/jobs" className="job-post-btn tran3s">Find a Job</Link></li>
                    )}
                  </ul>
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header> 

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
                <form onSubmit={handleLogin} className="mt-10">
                  {loginNotice && <div className="alert alert-info mb-20">{loginNotice}</div>}
                  {loginError && <div className="alert alert-danger mb-20">{loginError}</div>}
                  <div className="row">
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>Email or Username*</label>
                        <input type="text" placeholder="rshdkabir@gmail.com" value={loginForm.usernameOrEmail} onChange={e => setLoginForm(p => ({ ...p, usernameOrEmail: e.target.value }))} required />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-20">
                        <label>Password*</label>
                        <input 
                          type={showLoginPassword ? "text" : "password"} 
                          placeholder="Enter Password" 
                          className="pass_log_id" 
                          value={loginForm.password} 
                          onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))} 
                          required 
                        />
                        <span 
                          className="placeholder_icon" 
                          onClick={() => setShowLoginPassword(!showLoginPassword)}
                          style={{ cursor: 'pointer' }}
                        >
                          <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {showLoginPassword ? (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                              </svg>
                            )}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="col-12 text-end mb-2">
                        <a href="#" className="text-decoration-none" onClick={openForgotPassword}>Forget Password?</a>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={loginLoading}>{loginLoading ? 'Logging in...' : 'Login'}</button>
                    </div>
                  </div>
                </form>
                <p className="text-center mt-10">Don't have an account? <Link to="/signup" className="fw-500" onClick={openRegisterModal}>Sign up</Link></p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="changeUsernameModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-fullscreen modal-dialog-centered">
          <div className="container">
            <div className="user-data-form modal-content">
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              <div className="text-center">
                <h2>Change Username</h2>
              </div>
              <div className="form-wrapper m-auto">
                <form onSubmit={handleChangeUsername} className="mt-10">
                  {changeUsernameError && <div className="alert alert-danger mb-20">{changeUsernameError}</div>}
                  <div className="row">
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>Current Username*</label>
                        <input type="text" placeholder="Enter current username" value={changeUsernameForm.currentUsername} onChange={e => setChangeUsernameForm(p => ({ ...p, currentUsername: e.target.value }))} required />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>Password*</label>
                        <input
                          type={showChangeUsernamePassword ? "text" : "password"}
                          placeholder="Enter password"
                          className="pass_log_id"
                          value={changeUsernameForm.password}
                          onChange={e => setChangeUsernameForm(p => ({ ...p, password: e.target.value }))}
                          required
                        />
                        <span className="placeholder_icon" onClick={() => setShowChangeUsernamePassword(!showChangeUsernamePassword)} style={{ cursor: 'pointer' }}>
                          <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {showChangeUsernamePassword ? (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                              </svg>
                            )}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>New Username*</label>
                        <input type="text" placeholder="Enter new username" value={changeUsernameForm.newUsername} onChange={e => setChangeUsernameForm(p => ({ ...p, newUsername: e.target.value }))} required />
                      </div>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={changeUsernameLoading}>{changeUsernameLoading ? 'Updating...' : 'Update'}</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="changePasswordModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-fullscreen modal-dialog-centered">
          <div className="container">
            <div className="user-data-form modal-content">
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              <div className="text-center">
                <h2>Change Password</h2>
              </div>
              <div className="form-wrapper m-auto">
                <form onSubmit={handleChangePassword} className="mt-10">
                  {changePasswordError && <div className="alert alert-danger mb-20">{changePasswordError}</div>}
                  <div className="row">
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>Username*</label>
                        <input type="text" placeholder="Enter username" value={changePasswordForm.username} onChange={e => setChangePasswordForm(p => ({ ...p, username: e.target.value }))} required />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>Password*</label>
                        <input
                          type={showChangePasswordPassword ? "text" : "password"}
                          placeholder="Enter current password"
                          className="pass_log_id"
                          value={changePasswordForm.password}
                          onChange={e => setChangePasswordForm(p => ({ ...p, password: e.target.value }))}
                          required
                        />
                        <span className="placeholder_icon" onClick={() => setShowChangePasswordPassword(!showChangePasswordPassword)} style={{ cursor: 'pointer' }}>
                          <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {showChangePasswordPassword ? (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                              </svg>
                            )}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>New Password*</label>
                        <input
                          type={showChangePasswordNewPassword ? "text" : "password"}
                          placeholder="Enter new password"
                          className="pass_log_id"
                          value={changePasswordForm.newPassword}
                          onChange={e => setChangePasswordForm(p => ({ ...p, newPassword: e.target.value }))}
                          required
                        />
                        <span className="placeholder_icon" onClick={() => setShowChangePasswordNewPassword(!showChangePasswordNewPassword)} style={{ cursor: 'pointer' }}>
                          <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {showChangePasswordNewPassword ? (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                              </svg>
                            )}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={changePasswordLoading}>{changePasswordLoading ? 'Updating...' : 'Update'}</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal fade" id="deleteAccountModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-fullscreen modal-dialog-centered">
          <div className="container">
            <div className="user-data-form modal-content">
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              <div className="text-center">
                <h2>Delete Account</h2>
                <p className="text-danger mt-2">This action cannot be undone. All your data will be permanently deleted.</p>
              </div>
              <div className="form-wrapper m-auto">
                <form onSubmit={handleDeleteAccount} className="mt-10">
                  {deleteAccountError && <div className="alert alert-danger mb-20">{deleteAccountError}</div>}
                  <div className="row">
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>Username or Email*</label>
                        <input type="text" placeholder="Enter your username or email to confirm" value={deleteAccountForm.username} onChange={e => setDeleteAccountForm(p => ({ ...p, username: e.target.value }))} required />
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="input-group-meta position-relative mb-25">
                        <label>Password*</label>
                        <input
                          type={showDeleteAccountPassword ? "text" : "password"}
                          placeholder="Enter your password to confirm"
                          className="pass_log_id"
                          value={deleteAccountForm.password}
                          onChange={e => setDeleteAccountForm(p => ({ ...p, password: e.target.value }))}
                          required
                        />
                        <span className="placeholder_icon" onClick={() => setShowDeleteAccountPassword(!showDeleteAccountPassword)} style={{ cursor: 'pointer' }}>
                          <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {showDeleteAccountPassword ? (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                              </svg>
                            ) : (
                              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                              </svg>
                            )}
                          </span>
                        </span>
                      </div>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-danger fw-500 tran3s d-block mt-20 w-100" disabled={deleteAccountLoading}>{deleteAccountLoading ? 'Deleting...' : 'Delete Account'}</button>
                    </div>
                  </div>
                </form>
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
                    <form onSubmit={handleRegCandidate}>
                      {regError && <div className="alert alert-danger mb-20">{regError}</div>}
                      <div className="row">
                        <div className="col-md-6">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Name*</label>
                            <input type="text" placeholder="Rashed" value={regCandidate.name} onChange={e => setRegCandidate(p => ({ ...p, name: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="col-md-6">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Surname*</label>
                            <input type="text" placeholder="Kabir" value={regCandidate.surname} onChange={e => setRegCandidate(p => ({ ...p, surname: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Username*</label>
                            <input type="text" placeholder="rashedkabir" value={regCandidate.username} onChange={e => setRegCandidate(p => ({ ...p, username: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Email*</label>
                            <input type="email" placeholder="rshdkabir@gmail.com" value={regCandidate.email} onChange={e => setRegCandidate(p => ({ ...p, email: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Headline*</label>
                            <input type="text" placeholder="e.g. Senior Software Engineer" value={regCandidate.headline} onChange={e => setRegCandidate(p => ({ ...p, headline: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Profile photo (optional)</label>
                            <input type="file" accept="image/*" onChange={e => setRegCandidate(p => ({ ...p, profile: e.target.files?.[0] || null }))} />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-20">
                            <label>Password*</label>
                            <input 
                              type={showRegCandidatePassword ? "text" : "password"} 
                              placeholder="Enter Password" 
                              className="pass_log_id" 
                              value={regCandidate.password} 
                              onChange={e => setRegCandidate(p => ({ ...p, password: e.target.value }))} 
                              required 
                            />
                            <span 
                              className="placeholder_icon" 
                              onClick={() => setShowRegCandidatePassword(!showRegCandidatePassword)}
                              style={{ cursor: 'pointer' }}
                            >
                              <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {showRegCandidatePassword ? (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                                  </svg>
                                ) : (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                    <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                    <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                    <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                                  </svg>
                                )}
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-20">
                            <label>Confirm Password*</label>
                            <input 
                              type={showRegCandidateConfirmPassword ? "text" : "password"} 
                              placeholder="Confirm Password" 
                              className="pass_log_id"
                              value={regCandidate.confirmPassword} 
                              onChange={e => setRegCandidate(p => ({ ...p, confirmPassword: e.target.value }))} 
                              required 
                            />
                            <span 
                              className="placeholder_icon" 
                              onClick={() => setShowRegCandidateConfirmPassword(!showRegCandidateConfirmPassword)}
                              style={{ cursor: 'pointer' }}
                            >
                              <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {showRegCandidateConfirmPassword ? (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                                  </svg>
                                ) : (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                    <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                    <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                    <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                                  </svg>
                                )}
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Bio (optional)</label>
                            <textarea rows="6" placeholder="Brief bio about yourself" value={regCandidate.bio} onChange={e => setRegCandidate(p => ({ ...p, bio: e.target.value }))} style={{ minHeight: '180px', width: '100%' }} />
                          </div>
                        </div>
                        <div className="col-12">
                          <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={regLoading}>{regLoading ? 'Registering...' : 'Register'}</button>
                        </div>
                      </div>
                    </form>
                  </div>
                  <div className="tab-pane fade" role="tabpanel" id="regFc2">
                    <form onSubmit={handleRegEmployer}>
                      {regError && <div className="alert alert-danger mb-20">{regError}</div>}
                      <div className="row">
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Company name*</label>
                            <input type="text" placeholder="e.g. Tech Solutions Inc." value={regEmployer.name} onChange={e => setRegEmployer(p => ({ ...p, name: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Username*</label>
                            <input type="text" placeholder="zubayerhasan" value={regEmployer.username} onChange={e => setRegEmployer(p => ({ ...p, username: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Email*</label>
                            <input type="email" placeholder="zubayerhasan@gmail.com" value={regEmployer.email} onChange={e => setRegEmployer(p => ({ ...p, email: e.target.value }))} required />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Country*</label>
                            <select value={regEmployer.countryId} onChange={e => setRegEmployer(p => ({ ...p, countryId: e.target.value, cityId: '' }))} required style={{ minHeight: '48px', minWidth: '100%' }}>
                              <option value="" disabled>Select Country</option>
                              {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>City*</label>
                            <select value={regEmployer.cityId} onChange={e => setRegEmployer(p => ({ ...p, cityId: e.target.value }))} required disabled={!regEmployer.countryId} style={{ minHeight: '48px', minWidth: '100%' }}>
                              <option value="" disabled>Select City</option>
                              {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Employer Size*</label>
                            <select value={regEmployer.employeeSize} onChange={e => setRegEmployer(p => ({ ...p, employeeSize: e.target.value }))} required style={{ minHeight: '48px', minWidth: '100%' }}>
                              <option value="" disabled>Select Size</option>
                              <option value="1">1-10 employees</option>
                              <option value="2">11-50 employees</option>
                              <option value="3">51-200 employees</option>
                              <option value="4">201-500 employees</option>
                              <option value="5">500+ employees</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Logo (optional)</label>
                            <input type="file" accept="image/*" onChange={e => setRegEmployer(p => ({ ...p, profile: e.target.files?.[0] || null }))} />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-20">
                            <label>Password*</label>
                            <input 
                              type={showRegEmployerPassword ? "text" : "password"} 
                              placeholder="Enter Password" 
                              className="pass_log_id" 
                              value={regEmployer.password} 
                              onChange={e => setRegEmployer(p => ({ ...p, password: e.target.value }))} 
                              required 
                            />
                            <span 
                              className="placeholder_icon" 
                              onClick={() => setShowRegEmployerPassword(!showRegEmployerPassword)}
                              style={{ cursor: 'pointer' }}
                            >
                              <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {showRegEmployerPassword ? (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                                  </svg>
                                ) : (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                    <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                    <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                    <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                                  </svg>
                                )}
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-20">
                            <label>Confirm Password*</label>
                            <input 
                              type={showRegEmployerConfirmPassword ? "text" : "password"} 
                              placeholder="Confirm Password" 
                              className="pass_log_id"
                              value={regEmployer.confirmPassword} 
                              onChange={e => setRegEmployer(p => ({ ...p, confirmPassword: e.target.value }))} 
                              required 
                            />
                            <span 
                              className="placeholder_icon" 
                              onClick={() => setShowRegEmployerConfirmPassword(!showRegEmployerConfirmPassword)}
                              style={{ cursor: 'pointer' }}
                            >
                              <span className="passVicon eye-slash" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {showRegEmployerConfirmPassword ? (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                    <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/>
                                    <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/>
                                  </svg>
                                ) : (
                                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16" style={{ marginTop: '14px' }}>
                                    <path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/>
                                    <path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/>
                                    <path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/>
                                  </svg>
                                )}
                              </span>
                            </span>
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="input-group-meta position-relative mb-25">
                            <label>Company description*</label>
                            <textarea rows="6" placeholder="Brief company description (min. 5 characters)" value={regEmployer.bio} onChange={e => setRegEmployer(p => ({ ...p, bio: e.target.value }))} required minLength={5} style={{ minHeight: '180px', width: '100%' }} />
                          </div>
                        </div>
                        <div className="col-12">
                          <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={regLoading}>{regLoading ? 'Registering...' : 'Register'}</button>
                        </div>
                      </div>
                    </form>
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
