import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { authFetch } from '../api/api';
import { getProfileIdsFromToken, getUserRole } from '../api/authService';
import { extractApiErrorMessage } from '../api/errorUtils';

const BASE_URL = "http://localhost:5183";
const EMPLOYER_IMAGE_BASE = `${BASE_URL}/assets/images/profile/`;

const JobDetailsV1 = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const relatedJobsRef = React.useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [applying, setApplying] = useState(false);
  const [withdrawing, setWithdrawing] = useState(false);
  const [applyError, setApplyError] = useState('');
  const [applySuccess, setApplySuccess] = useState('');

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - relatedJobsRef.current.offsetLeft);
    setScrollLeft(relatedJobsRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - relatedJobsRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast
    relatedJobsRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollLeftBtn = () => {
    if (relatedJobsRef.current) {
      relatedJobsRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRightBtn = () => {
    if (relatedJobsRef.current) {
      relatedJobsRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }

    const fetchJobDetails = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Jobs/${id}`);
        if (response.ok) {
          const data = await response.json();
          setJob(data);
        } else {
          console.error("Failed to fetch job details");
        }
      } catch (error) {
        console.error("Error fetching job details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }, 100);
      fetchJobDetails();
    }
  }, [id]);

  useEffect(() => {
    const fetchRelatedJobs = async () => {
      if (!job || !job.category) return;

      try {
        const response = await fetch(`${BASE_URL}/Jobs?page=1&take=50`);
        if (response.ok) {
          const data = await response.json();
          let allJobs = [];
          if (Array.isArray(data)) {
            allJobs = data;
          } else if (data && data.items) {
            allJobs = data.items;
          }

          const filtered = allJobs.filter(
            (j) => j.categoryName === job.category && j.id !== job.id
          );
          
          setRelatedJobs(filtered);
        }
      } catch (error) {
        console.error("Error fetching related jobs:", error);
      }
    };

    fetchRelatedJobs();
  }, [job]);

  const handleApplyClick = async (e) => {
    e.preventDefault();
    setApplyError('');
    setApplySuccess('');

    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

    if (!isAuthenticated) {
      const openLoginModal = () => {
        if (typeof window === 'undefined') return;
        const loginEl = document.getElementById('loginModal');
        if (loginEl && window.bootstrap?.Modal) {
          window.bootstrap.Modal.getOrCreateInstance(loginEl).show();
          return true;
        }
        return false;
      };
      setTimeout(() => {
        if (!openLoginModal()) {
          navigate('/', { state: { openLoginModal: true }, replace: false });
        }
      }, 0);
      return;
    }

    const role = getUserRole();
    if (role !== 'Candidate') {
      setApplyError('Only candidate accounts can apply to jobs.');
      return;
    }

    const { candidateId } = getProfileIdsFromToken();
    if (!candidateId) {
      setApplyError('Candidate id not found. Please log in again.');
      return;
    }

    try {
      setApplying(true);
      const res = await authFetch(
        `/JobApplications/${candidateId}/${job.id}`,
        { method: 'POST' },
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to apply job.', res.status));
      }

      setApplySuccess('Application submitted successfully.');
    } catch (error) {
      setApplyError(error instanceof Error ? error.message : 'Failed to apply job.');
    } finally {
      setApplying(false);
    }
  };

  const handleWithdrawClick = async (e) => {
    e.preventDefault();
    setApplyError('');
    setApplySuccess('');

    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
      setApplyError('Please log in to withdraw your application.');
      return;
    }

    const role = getUserRole();
    if (role !== 'Candidate') {
      setApplyError('Only candidate accounts can withdraw applications.');
      return;
    }

    const { candidateId } = getProfileIdsFromToken();
    if (!candidateId) {
      setApplyError('Candidate id not found. Please log in again.');
      return;
    }

    try {
      setWithdrawing(true);
      const res = await authFetch(
        `/JobApplications/${candidateId}/${job.id}`,
        { method: 'DELETE' },
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to withdraw application.', res.status));
      }

      setApplySuccess('Application withdrawn successfully.');
    } catch (error) {
      setApplyError(error instanceof Error ? error.message : 'Failed to withdraw application.');
    } finally {
      setWithdrawing(false);
    }
  };

  if (loading) {
    return <div className="container pt-100 pb-100 text-center"><h2>Loading...</h2></div>;
  }

  if (!job) {
    return <div className="container pt-100 pb-100 text-center"><h2>Job not found</h2></div>;
  }

  const employerLink = job.employerLinks && String(job.employerLinks).trim();
  const visitWebsiteHref = employerLink ? (employerLink.startsWith('http') ? employerLink : `https://${employerLink}`) : '#';

  const statusMap = { Active: '🟢 Active', Aktiv: '🟢 Active', EndingSoon: '⏳ Ending soon', LastDay: '⚠️ Last day', Expired: '❌ Expired', 1: '⏳ Ending soon', 2: '⚠️ Last day', 3: '❌ Expired', 4: '🟢 Active' };
  const deadlineStatus = job.deadlineStatus ?? job.DeadlineStatus;
  const statusLabel = statusMap[deadlineStatus] ?? (typeof deadlineStatus === 'string' ? deadlineStatus : '');
  const statusBg = statusLabel?.includes('Expired') ? '#fee2e2' : statusLabel?.includes('Last day') ? '#fef3c7' : statusLabel?.includes('Ending') ? '#dbeafe' : '#dcfce7';
  const statusColor = statusLabel?.includes('Expired') ? '#b91c1c' : statusLabel?.includes('Last day') ? '#b45309' : statusLabel?.includes('Ending') ? '#1d4ed8' : '#166534';

  return (
    <div className="main-page-wrapper">
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white" style={{ wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-all' }}>{job.name}</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">
                  {job.jobType} position in {job.city}, {job.country}
                </p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>

      <section className="job-details pt-100 lg-pt-80 pb-130 lg-pb-80">
        <div className="container-fluid" style={{ maxWidth: '1800px' }}>
          <div className="row ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
            <div className="col-xxl-9 col-xl-8">
              <div className="details-post-data me-xxl-5 pe-xxl-4">
                <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
                  {statusLabel && (
                    <span
                      className="badge"
                      style={{
                        fontSize: '14px',
                        fontWeight: 600,
                        padding: '8px 16px',
                        lineHeight: 1.2,
                        borderRadius: '8px',
                        backgroundColor: statusBg,
                        color: statusColor,
                        border: `1px solid ${statusColor}33`,
                      }}
                    >
                      {statusLabel}
                    </span>
                  )}
                  <span style={{ fontSize: '16px', color: '#9ca3af', fontWeight: 430 }}>
                    Create: {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : '—'} · End: {job.endedAt ? new Date(job.endedAt).toLocaleDateString() : '—'}
                  </span>
                </div>
                <h3 className="post-title" style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                  {job.name}
                </h3>
                
                <div className="post-block border-style mt-50 lg-mt-30">
                  <div className="d-flex align-items-center">
                    <div className="block-numb text-center fw-500 text-white rounded-circle me-2">1</div>
                    <h4 className="block-title">Overview</h4>
                  </div>
                  <p style={{ wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-all' }}>{job.description}</p>
                </div>

                {job.responsibilities && job.responsibilities.length > 0 && (
                  <div className="post-block border-style mt-40 lg-mt-30">
                    <div className="d-flex align-items-center">
                      <div className="block-numb text-center fw-500 text-white rounded-circle me-2">2</div>
                      <h4 className="block-title">Responsibilities</h4>
                    </div>
                    <ul className="list-type-two style-none mb-15">
                      {job.responsibilities.map((res, index) => (
                        <li key={index} style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>{res}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {job.requiredSkills && job.requiredSkills.length > 0 && (
                  <div className="post-block border-style mt-40 lg-mt-30">
                    <div className="d-flex align-items-center">
                      <div className="block-numb text-center fw-500 text-white rounded-circle me-2">3</div>
                      <h4 className="block-title">Required Skills:</h4>
                    </div>
                    <ul className="list-type-two style-none mb-15">
                      {job.requiredSkills.map((skill, index) => (
                        <li key={index} style={{ wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-all' }}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {job.benefits && job.benefits.length > 0 && (
                  <div className="post-block border-style mt-40 lg-mt-30">
                    <div className="d-flex align-items-center">
                      <div className="block-numb text-center fw-500 text-white rounded-circle me-2">4</div>
                      <h4 className="block-title">Benefits:</h4>
                    </div>
                    <ul className="list-type-two style-none mb-15">
                      {job.benefits.map((benefit, index) => (
                        <li key={index} style={{ wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-all' }}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="col-xxl-3 col-xl-4">
              <div className="job-company-info ms-xl-5 ms-xxl-0 lg-mt-50">
                <img
                  src={job.employerProfile ? `${BASE_URL}/assets/images/profile/${job.employerProfile}` : '/images/logo/media_37.png'}
                  alt={job.employerName || 'Employer'}
                  className="m-auto logo"
                  style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '50%' }}
                  onError={(e) => { e.currentTarget.src = '/images/logo/media_37.png'; }}
                />
                <div className="text-md text-dark text-center mt-15 mb-20" style={{ fontSize: '24px' }}>{job.employerName || '—'}</div>
                <a
                  href={visitWebsiteHref}
                  target={employerLink ? '_blank' : undefined}
                  rel={employerLink ? 'noopener noreferrer' : undefined}
                  className="website-btn tran3s"
                  style={{ fontSize: '16px' }}
                >
                  Visit website
                </a>

                <div className="border-top mt-40 pt-40">
                  <ul className="job-meta-data row style-none">
                    <li className="col-12" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', display: 'block' }}>Salary</span>
                      <div style={{ fontSize: '20px' }}>${job.minSalary}-${job.maxSalary}/{job.range}</div>
                    </li>
                    <li className="col-12" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', display: 'block' }}>Expertise</span>
                      <div style={{ fontSize: '19px' }}>{job.expertise}</div>
                    </li>
                    <li className="col-xl-7 col-md-4 col-sm-6" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', display: 'block' }}>English</span>
                      <div style={{ fontSize: '19px' }}>{job.english && String(job.english).trim() && job.english !== '0' ? job.english : '—'}</div>
                    </li>
                    <li className="col-xl-7 col-md-4 col-sm-6" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', display: 'block' }}>Location</span>
                      <div style={{ fontSize: '19px' }}>{job.country}, {job.city}</div>
                    </li>
                    <li className="col-xl-5 col-md-4 col-sm-6" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', display: 'block' }}>Job Type</span>
                      <div style={{ fontSize: '19px', color: '#b91c1c' }}>{job.jobType}</div>
                    </li>
                    <li className="col-xl-7 col-md-4 col-sm-6" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', display: 'block' }}>Experience</span>
                      <div style={{ fontSize: '19px' }}>{job.experienceDemand} Years</div>
                    </li>
                    <li className="col-xl-5 col-md-4 col-sm-6" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '17px', display: 'block' }}>Category</span>
                      <div style={{ fontSize: '19px' }}>{job.category}</div>
                    </li>
                  </ul>
                  {job.getSkills && job.getSkills.length > 0 && (
                    <div className="d-flex flex-wrap gap-2 pt-15" style={{ rowGap: '8px' }}>
                      {job.getSkills.map((skill) => (
                        <span
                          key={skill.id}
                          className="d-inline-block px-3 py-2 rounded-pill"
                          style={{ fontSize: '14px', backgroundColor: 'rgba(16, 185, 129, 0.12)', color: '#047857', border: '1px solid rgba(16, 185, 129, 0.25)' }}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  )}
                  {applyError && (
                    <div className="alert alert-danger mt-3 mb-0 py-2" role="alert">
                      {applyError}
                    </div>
                  )}
                  {applySuccess && (
                    <div className="alert alert-success mt-3 mb-0 py-2" role="alert">
                      {applySuccess}
                    </div>
                  )}
                  <div className="d-flex gap-2 mt-25">
                    <a
                      href="#"
                      className="btn-one w-100"
                      onClick={handleApplyClick}
                      aria-disabled={applying || withdrawing}
                      style={{
                        fontSize: '18px',
                        borderRadius: '999px',
                        backgroundColor: '#10b981',
                        border: '1px solid #059669',
                        boxShadow: '0 10px 24px rgba(16, 185, 129, 0.35)',
                      }}
                    >
                      {applying ? 'Applying...' : 'Apply Now'}
                    </a>
                    <a
                      href="#"
                      className="btn-one w-100"
                      onClick={handleWithdrawClick}
                      aria-disabled={applying || withdrawing}
                      style={{
                        fontSize: '18px',
                        borderRadius: '999px',
                        backgroundColor: '#ef4444',
                        border: '1px solid #dc2626',
                        boxShadow: '0 10px 24px rgba(239, 68, 68, 0.28)',
                      }}
                    >
                      {withdrawing ? 'Withdrawing...' : 'Withdraw'}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedJobs.length > 0 && (
        <section className="job-listing-three pt-100 lg-pt-80 pb-130 lg-pb-80" style={{ backgroundColor: '#f0fdf4' }}>
          <div className="container-fluid" style={{ maxWidth: '1800px' }}>
            <div className="d-flex justify-content-between align-items-center mb-50 lg-mb-20 ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
              <div className="title-one">
                <h2 className="fw-600" style={{ color: '#244034' }}>Related Jobs</h2>
              </div>
              <div className="slider-arrows d-flex gap-2">
                <button 
                  onClick={scrollLeftBtn}
                  className="rounded-circle d-flex align-items-center justify-content-center border-0 tran3s"
                  style={{ width: '40px', height: '40px', background: 'rgba(36, 64, 52, 0.1)', color: '#244034' }}
                >
                  <i className="bi bi-chevron-left"></i>
                </button>
                <button 
                  onClick={scrollRightBtn}
                  className="rounded-circle d-flex align-items-center justify-content-center border-0 tran3s"
                  style={{ width: '40px', height: '40px', background: 'rgba(36, 64, 52, 0.1)', color: '#244034' }}
                >
                  <i className="bi bi-chevron-right"></i>
                </button>
              </div>
            </div>
            
            <div 
              className="row flex-nowrap overflow-auto pb-4 ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4" 
              ref={relatedJobsRef}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              style={{ 
                scrollBehavior: 'smooth', 
                overflowX: 'auto', 
                msOverflowStyle: 'none', 
                scrollbarWidth: 'none',
                cursor: isDragging ? 'grabbing' : 'grab',
                userSelect: 'none' 
              }}
            >
              {relatedJobs.map((relatedJob) => {
                const statusMap = { Active: '🟢 Active', Aktiv: '🟢 Aktiv', EndingSoon: '⏳ Ending soon', LastDay: '⚠️ Last day', Expired: '❌ Expired', 1: '⏳ Ending soon', 2: '⚠️ Last day', 3: '❌ Expired', 4: '🟢 Active' };
                const statusLabel = statusMap[relatedJob.deadlineStatus] ?? (typeof relatedJob.deadlineStatus === 'string' ? relatedJob.deadlineStatus : '');
                const statusKey = typeof relatedJob.deadlineStatus === 'number' ? [null, 'EndingSoon', 'LastDay', 'Expired', 'Active'][relatedJob.deadlineStatus] : relatedJob.deadlineStatus;
                const statusColor = statusKey === 'Expired' ? '#b91c1c' : statusKey === 'EndingSoon' || statusKey === 'LastDay' ? '#d97706' : '#047857';
                return (
                <div
                  className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 mb-30 flex-shrink-0"
                  key={relatedJob.id}
                  style={{ paddingLeft: '12px', paddingRight: '12px' }}
                >
                  <div
                    className="job-list-two position-relative"
                    style={{
                      borderRadius: '8px',
                      padding: '3px 6px',
                      background: 'linear-gradient(145deg, #f9fffb 0%, #e7f5ec 50%, #dff0e6 100%)',
                      border: '1px solid rgba(16, 185, 129, 0.2)',
                      boxShadow: '0 5px 15px rgba(15, 118, 110, 0.14)',
                      height: '380px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '3px',
                      transition: 'transform 0.18s ease-out, box-shadow 0.18s ease-out, border-color 0.18s ease-out',
                      lineHeight: 1.5,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = '0 18px 45px rgba(15, 118, 110, 0.26)';
                      e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 14px 35px rgba(15, 118, 110, 0.18)';
                      e.currentTarget.style.borderColor = 'rgba(16, 185, 129, 0.18)';
                    }}
                  >
                    <div className="d-flex align-items-center justify-content-between mb-2">
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <Link to={`/jobs/${relatedJob.id}`} className="logo me-2">
                          <img
                            src={relatedJob.employerProfile ? `${EMPLOYER_IMAGE_BASE}${relatedJob.employerProfile}` : '/images/logo/media_22.png'}
                            alt={relatedJob.employerName || 'Employer'}
                            className="m-auto rounded-circle"
                            style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '50%' }}
                            onError={(e) => { e.currentTarget.src = '/images/logo/media_22.png'; }}
                          />
                        </Link>
                        {relatedJob.employerName && (
                          <Link
                            to={`/jobs/${relatedJob.id}`}
                            style={{ marginTop: '3px', fontSize: '15px', fontWeight: 600, color: '#000000', textDecoration: 'none', maxWidth: '120px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
                            onMouseEnter={(e) => (e.currentTarget.style.color = '#15803d')}
                            onMouseLeave={(e) => (e.currentTarget.style.color = '#000000')}
                          >
                            {relatedJob.employerName}
                          </Link>
                        )}
                      </div>
                      {relatedJob.endedAt && new Date(relatedJob.endedAt).getFullYear() > 2000 && (
                        <div style={{ textAlign: 'right' }}>
                          <div style={{ fontSize: '18px', color: statusColor, fontWeight: 600, marginBottom: '2px' }}>{statusLabel}</div>
                          <div style={{ fontSize: '12px', color: '#4b5563' }}>
                            Deadline: <span style={{ color: '#047857', fontWeight: 600, fontSize: '11px' }}>{new Date(relatedJob.endedAt).toLocaleDateString()}</span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div style={{ marginTop: '4px', marginBottom: '4px' }}>
                      <div style={{ marginBottom: '2px' }}>
                        <span style={{ fontSize: '16px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.03em', lineHeight: '24px' }}>Experience:</span>{' '}
                        <span style={{ fontSize: '14px', fontWeight: 500, color: '#005500' }}>{relatedJob.expertise}</span>
                      </div>
                      <div style={{ marginBottom: '2px' }}>
                        <span style={{ fontSize: '16px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.03em' }}>Job Type:</span>{' '}
                        <span style={{ fontSize: '14px', fontWeight: 500, color: '#b91c1c' }}>{relatedJob.jobType}</span>
                      </div>
                      {relatedJob.english && relatedJob.english !== '0' && (
                        <div>
                          <span style={{ fontSize: '16px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.03em' }}>English:</span>{' '}
                          <span style={{ fontSize: '14px', fontWeight: 500, color: '#047857' }}>{relatedJob.english}</span>
                        </div>
                      )}
                    </div>
                    <div className="mb-1" style={{ marginTop: '2px' }}>
                      <Link
                        to={`/jobs/${relatedJob.id}`}
                        className="title fw-500 tran3s"
                        style={{ fontSize: '25px', color: '#022c22', display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis' }}
                        onMouseEnter={(e) => (e.target.style.color = '#15803d')}
                        onMouseLeave={(e) => (e.target.style.color = '#022c22')}
                      >
                        {relatedJob.name}
                      </Link>
                    </div>
                    <div className="job-salary" style={{ fontSize: '13px', color: '#065f46', fontFamily: 'Consolas' }}>
                      <span className="fw-600 text-dark" style={{ fontSize: '19px', color: '#047857' }}>${relatedJob.minSalary}-{relatedJob.maxSalary}</span>{' '}
                      <span style={{ color: 'var(--bs-gray)', fontSize: '18px' }}>/ {relatedJob.range}</span>
                    </div>
                    <div style={{ flex: 1, minHeight: 0 }} aria-hidden="true" />
                    <div className="d-flex align-items-center justify-content-between" style={{ marginTop: '0px', justifyContent: 'flex-end', alignItems: 'flex-end' }}>
                      <div className="job-location" style={{ fontSize: '13px', color: '#065f46' }}>
                        <div style={{ display: 'flex', gap: '16px', flexFlow: 'row', alignItems: 'center' }}>
                          <div>
                            <span style={{ display: 'block', fontSize: '12px', letterSpacing: '0.03em', textTransform: 'uppercase', color: 'var(--bs-dark)' }}>Country</span>
                            <Link to={`/jobs/${relatedJob.id}`} style={{ display: 'block', fontWeight: 600, color: '#047857', fontSize: '12px', textDecoration: 'none' }}>{relatedJob.country}</Link>
                          </div>
                          <div>
                            <span style={{ display: 'block', fontSize: '12px', letterSpacing: '0.03em', textTransform: 'uppercase', color: 'var(--bs-dark)' }}>City</span>
                            <Link to={`/jobs/${relatedJob.id}`} style={{ display: 'block', fontWeight: 600, color: '#047857', fontSize: '12px', textDecoration: 'none' }}>{relatedJob.city}</Link>
                          </div>
                        </div>
                      </div>
                      <Link
                        to={`/jobs/${relatedJob.id}`}
                        className="apply-btn text-center tran3s"
                        style={{
                          fontSize: '13px', padding: '6px 14px', minWidth: '80px', height: '41px', borderRadius: '999px',
                          backgroundColor: '#10b981', border: '1px solid #059669', color: '#ecfdf5',
                          boxShadow: '0 6px 14px rgba(16, 185, 129, 0.3)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                        }}
                      >
                        APPLY
                      </Link>
                    </div>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default JobDetailsV1;
