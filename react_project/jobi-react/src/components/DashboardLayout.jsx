import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, Outlet } from 'react-router-dom';
import { isAuthenticated, getUserRole, logout, getUsername, isAdminOnly, getDashboardRole } from '../api/authService';

const DashboardLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [authState, setAuthState] = useState(isAuthenticated());
  const [userRole, setUserRole] = useState(getDashboardRole() || getUserRole());
  const [username, setUsername] = useState(getUsername());
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const onAuthChange = () => {
      setAuthState(isAuthenticated());
      setUserRole(getDashboardRole() || getUserRole());
      setUsername(getUsername());
    };
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  useEffect(() => {
    if (!authState) {
      navigate('/', { replace: true });
    } else if (isAdminOnly()) {
      navigate('/', { replace: true });
    }
  }, [authState, navigate]);

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const candidateMenuItems = [
    { path: '/dashboard/profile', icon: 'bi-person', label: 'My Profile' },
    { path: '/dashboard/resume', icon: 'bi-file-earmark-text', label: 'CV / Resume' },
    { path: '/dashboard/saved-jobs', icon: 'bi-bookmark', label: 'Saved Jobs' },
  ];

  const employerMenuItems = [
    { path: '/dashboard/profile', icon: 'bi-building', label: 'Company Profile' },
    { path: '/dashboard/submit-job', icon: 'bi-plus-circle', label: 'Post a Job' },
    { path: '/dashboard/my-jobs', icon: 'bi-briefcase', label: 'My Jobs' },
    { path: '/dashboard/saved-candidates', icon: 'bi-people', label: 'Candidates' },
    { path: '/dashboard/blogs', icon: 'bi-journal-text', label: 'Blogs' },
  ];

  const menuItems = userRole === 'Employer' ? employerMenuItems : candidateMenuItems;

  if (!authState) {
    return null;
  }

  return (
    <div className="dashboard-wrapper d-flex">
      <aside className={`dash-aside-navbar ${sidebarOpen ? 'show' : ''}`} style={{
        width: '260px',
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #1a1a2e 0%, #16213e 100%)',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000,
        padding: '20px 15px',
        overflowY: 'auto',
        boxShadow: '2px 0 10px rgba(0,0,0,0.1)'
      }}>
        <div className="position-relative">
          <div className="d-flex align-items-center justify-content-between mb-4 pb-3" style={{borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
            <Link to="/" className="d-flex align-items-center text-decoration-none">
              <div className="d-flex align-items-center">
                <div style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '10px',
                  background: 'linear-gradient(135deg, #00bf58 0%, #00a34d 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: '10px'
                }}>
                  <i className="bi bi-briefcase-fill text-white" style={{fontSize: '20px'}}></i>
                </div>
                <span style={{
                  color: '#fff',
                  fontSize: '22px',
                  fontWeight: 700,
                  letterSpacing: '-0.5px'
                }}>JobSearch</span>
              </div>
            </Link>
            <button 
              className="d-block d-md-none" 
              style={{border: 'none', background: 'none', color: '#fff', fontSize: '20px'}}
              onClick={() => setSidebarOpen(false)}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </div>

          <div className="user-data text-center mb-4 p-4 rounded" style={{
            background: 'linear-gradient(135deg, rgba(0,191,88,0.15) 0%, rgba(0,191,88,0.05) 100%)',
            border: '1px solid rgba(0,191,88,0.2)'
          }}>
            <div className="user-avatar mx-auto mb-3" style={{
              width: '70px', 
              height: '70px', 
              borderRadius: '50%', 
              background: 'linear-gradient(135deg, #00bf58 0%, #00a34d 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              fontSize: '28px',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(0,191,88,0.4)'
            }}>
              {username ? username.charAt(0).toUpperCase() : 'U'}
            </div>
            <h6 className="mb-1 text-white" style={{fontSize: '16px', fontWeight: 600}}>{username || 'User'}</h6>
            <span className="badge" style={{
              background: userRole === 'Employer' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(0,191,88,0.2)',
              color: userRole === 'Employer' ? '#818cf8' : '#00bf58',
              fontSize: '11px',
              padding: '5px 12px',
              borderRadius: '20px',
              fontWeight: 500
            }}>
              {userRole === 'Employer' ? 'Employer' : 'Candidate'}
            </span>
          </div>

          <nav className="dashboard-main-nav">
            <ul className="list-unstyled mb-0">
              {menuItems.map((item) => (
                <li key={item.path} className="mb-1">
                  <Link 
                    to={item.path} 
                    className="d-flex align-items-center p-3 rounded text-decoration-none"
                    style={{
                      transition: 'all 0.2s',
                      background: isActive(item.path) ? '#00bf58' : 'transparent',
                      color: isActive(item.path) ? '#fff' : 'rgba(255,255,255,0.7)'
                    }}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <i className={`bi ${item.icon} me-3`} style={{fontSize: '18px', width: '20px'}}></i>
                    <span style={{fontSize: '14px'}}>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div style={{borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '20px', paddingTop: '20px'}}>
              <Link 
                to="/" 
                className="d-flex align-items-center p-3 rounded text-decoration-none mb-1"
                style={{color: 'rgba(255,255,255,0.7)', transition: 'all 0.2s'}}
              >
                <i className="bi bi-house me-3" style={{fontSize: '18px', width: '20px'}}></i>
                <span style={{fontSize: '14px'}}>Home</span>
              </Link>
              <a 
                href="#" 
                onClick={handleLogout}
                className="d-flex align-items-center p-3 rounded text-decoration-none"
                style={{color: '#ff6b6b', transition: 'all 0.2s'}}
              >
                <i className="bi bi-box-arrow-right me-3" style={{fontSize: '18px', width: '20px'}}></i>
                <span style={{fontSize: '14px'}}>Logout</span>
              </a>
            </div>
          </nav>
        </div>
      </aside>

      <div className="dashboard-body" style={{
        marginLeft: '260px',
        width: 'calc(100% - 260px)',
        minHeight: '100vh',
        background: '#f5f7fa',
        padding: '30px'
      }}>
        <div className="d-md-none mb-3">
          <button 
            className="btn btn-success d-flex align-items-center"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <i className="bi bi-list me-2"></i> Menu
          </button>
        </div>

        <Outlet />
      </div>

      {sidebarOpen && (
        <div 
          className="sidebar-overlay d-md-none" 
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 999
          }}
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <style>{`
        @media (max-width: 768px) {
          .dash-aside-navbar {
            transform: translateX(-100%);
            transition: transform 0.3s ease;
          }
          .dash-aside-navbar.show {
            transform: translateX(0);
          }
          .dashboard-body {
            margin-left: 0 !important;
            width: 100% !important;
          }
        }
        .dash-aside-navbar a:hover {
          background: rgba(255,255,255,0.1) !important;
          color: #fff !important;
        }
        .dash-aside-navbar a.active:hover {
          background: #00bf58 !important;
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
