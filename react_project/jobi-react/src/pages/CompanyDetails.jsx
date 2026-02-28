import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { isAuthenticated } from '../api/authService';

const API_BASE = 'http://localhost:5183';
const EMPLOYER_IMAGE_BASE = `${API_BASE}/assets/images/profile/`;

const CompanyDetails = () => {
  const { id } = useParams();
  const [authState, setAuthState] = useState(isAuthenticated());
  const [employer, setEmployer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getImageUrl = (profile) => {
    if (profile && profile.startsWith('http')) return profile;
    if (profile) return `${EMPLOYER_IMAGE_BASE}${profile}`;
    return '/images/logo/media_29.png';
  };

  const formatLocation = (cityName, countryName) => {
    if (cityName && countryName) return `${cityName}, ${countryName}`;
    if (cityName) return cityName;
    if (countryName) return countryName;
    return '—';
  };

  const formatJobType = (type) => {
    if (!type) return 'Fulltime';
    const t = String(type).toLowerCase();
    if (t.includes('part')) return 'Part time';
    if (t.includes('hourly')) return 'Hourly';
    if (t.includes('fixed')) return 'Fixed Price';
    return type;
  };

  const formatJobTypeClass = (type) => {
    if (!type) return 'fw-500';
    const t = String(type).toLowerCase();
    return t.includes('part') ? 'fw-500 part-time' : 'fw-500';
  };

  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const fetchEmployer = async () => {
      if (!id) {
        setLoading(false);
        setError('Company ID is required');
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_BASE}/Employers/${id}`);
        if (response.ok) {
          const data = await response.json();
          setEmployer(data);
        } else {
          setEmployer(null);
          setError(response.status === 404 ? 'Company not found' : 'Failed to load company');
        }
      } catch (err) {
        console.error('Error fetching company:', err);
        setEmployer(null);
        setError('Failed to load company');
      } finally {
        setLoading(false);
      }
    };
    fetchEmployer();
  }, [id]);

  useEffect(() => {
    const onAuthChange = () => setAuthState(isAuthenticated());
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  if (loading) {
    return (
      <div className="main-page-wrapper">
        <div className="inner-banner-one position-relative">
          <div className="container">
            <div className="text-center py-5">
              <div className="spinner-border" role="status" style={{ width: '2.5rem', height: '2.5rem', color: '#059669', borderWidth: '3px' }}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-white mt-3 mb-0">Loading company...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !employer) {
    return (
      <div className="main-page-wrapper">
        <div className="inner-banner-one position-relative">
          <div className="container">
            <div className="text-center py-5">
              <p className="text-white mb-3">{error || 'Company not found'}</p>
              <Link to="/companies" className="btn-ten fw-500 text-white">Back to Companies</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const name = employer.name ?? employer.Name ?? 'Company';
  const profile = employer.profile ?? employer.Profile;
  const email = employer.email ?? employer.Email;
  const cityName = employer.cityName ?? employer.CityName;
  const countryName = employer.countryName ?? employer.CountryName;
  const address = employer.address ?? employer.Address;
  const mapAddress = employer.mapAddress ?? employer.MapAddress;
  const about = employer.about ?? employer.About;

  const mapQuery = mapAddress || address || formatLocation(cityName, countryName) || 'World';
  const mapSrc = `https://maps.google.com/maps?width=600&height=400&hl=en&q=${encodeURIComponent(mapQuery)}&t=&z=12&ie=UTF8&iwloc=B&output=embed`;
  const companySizeRaw = employer.companySize ?? employer.CompanySize ?? 0;
  const getCompanySizeLabel = (size) => {
    const sizes = { 1: '1-10 employees', 2: '11-50 employees', 3: '51-200 employees', 4: '201-500 employees', 5: '500+ employees' };
    return sizes[size] || null;
  };
  const companySizeLabel = getCompanySizeLabel(companySizeRaw);
  const jobs = Array.isArray(employer.jobs) ? employer.jobs : (Array.isArray(employer.Jobs) ? employer.Jobs : []);
  const jobCount = employer.jobCount ?? employer.JobCount ?? jobs.length;
  const categories = employer.categories ?? employer.Categories ?? [];
  const link = employer.link ?? employer.Link ?? (employer.links ?? employer.Links)?.[0];
  const links = employer.links ?? employer.Links ?? [];
  const createdAt = employer.createdAt ?? employer.CreatedAt;

  return (
    <div className="main-page-wrapper">
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">{name}</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">{formatLocation(cityName, countryName) || 'Company details'}</p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>

      <section className="company-details pt-110 lg-pt-80 pb-160 xl-pb-150 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xxl-3 col-xl-4 order-xl-last">
              <div className="job-company-info ms-xl-5 ms-xxl-0 lg-mb-50">
                <img src={getImageUrl(profile)} alt={name} className="m-auto logo" style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '50%' }} onError={(e) => { e.target.src = '/images/logo/media_29.png'; }} />
                <div className="text-md text-dark text-center mt-15 mb-20 lg-mb-10" style={{ fontSize: '24px', fontWeight: 600 }}>{name}</div>
                {link && (
                  <div className="text-center mt-10 mb-20 lg-mb-10">
                    <a href={link.startsWith('http') ? link : `https://${link}`} className="website-btn-two tran3s" target="_blank" rel="noreferrer">Visit our website</a>
                  </div>
                )}

                <div className="border-top mt-35 lg-mt-20 pt-25">
                  <ul className="job-meta-data row style-none">
                    {createdAt && (
                      <li className="col-12">
                        <span>Created: </span>
                        <div>{new Date(createdAt).toLocaleDateString()}</div>
                      </li>
                    )}
                    {(cityName || countryName) && (
                      <li className="col-12">
                        <span>Location: </span>
                        <div>{formatLocation(cityName, countryName)}</div>
                      </li>
                    )}
                    <li className="col-12">
                      <span>Size:</span>
                      <div>{companySizeLabel || '—'}</div>
                    </li>
                    <li className="col-12">
                      <span>Vacancies:</span>
                      <div>{jobCount} job{jobCount !== 1 ? 's' : ''}</div>
                    </li>
                    {Array.isArray(categories) && categories.length > 0 && (
                      <li className="col-12">
                        <span>Categories:</span>
                        <div>{categories.join(', ')}</div>
                      </li>
                    )}
                    {email && (
                      <li className="col-12">
                        <span>Email: </span>
                        <div><a href={`mailto:${email}`}>{email}</a></div>
                      </li>
                    )}
                    {links && links.length > 0 && (
                      <li className="col-12">
                        <span>Social: </span>
                        <div>
                          {links.slice(0, 4).map((url, idx) => (
                            <a key={idx} href={url.startsWith('http') ? url : `https://${url}`} className="me-3" target="_blank" rel="noreferrer"><i className="bi bi-link-45deg"></i></a>
                          ))}
                        </div>
                      </li>
                    )}
                  </ul>

                  <a href="#" className="btn-ten fw-500 text-white w-100 text-center tran3s mt-25">Send Message</a>
                </div>
              </div>
            </div>
            <div className="col-xxl-9 col-xl-8 order-xl-first">
              <div className="details-post-data me-xxl-5 pe-xxl-4">
                {about && (
                  <>
                    <h3>Overview</h3>
                    <p>{about}</p>
                  </>
                )}
                {address && (
                  <>
                    <h3>Address</h3>
                    <p>{address}</p>
                  </>
                )}
                {(address || cityName || countryName) && (
                  <>
                    <h3 className="mt-35 lg-mt-25">Location</h3>
                    <div className="map-banner mt-25 mb-30" style={{ height: '350px', borderRadius: '12px', overflow: 'hidden' }}>
                      <div className="gmap_canvas h-100 w-100">
                        <iframe className="gmap_iframe h-100 w-100" title="Company location" src={mapSrc} style={{ border: 0 }}></iframe>
                      </div>
                    </div>
                  </>
                )}
                {!about && !address && (
                  <p className="text-muted">No additional information available.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="company-open-position pt-80 lg-pt-60 pb-100 lg-pb-60">
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-lg-6">
              <div className="title-two">
                <h2>Open Position</h2>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="d-flex justify-content-lg-end">
                <Link to={`/jobs?employerId=${id}`} className="btn-six">Explore More</Link>
              </div>
            </div>
          </div>
          <div className="mt-50">
            {jobs.length === 0 ? (
              <p className="text-muted text-center py-4">No open positions at the moment.</p>
            ) : (
              jobs.slice(0, 5).map((job) => {
                const jobId = job.id ?? job.Id;
                const jobName = job.name ?? job.Name ?? 'Job';
                const jobType = job.type ?? job.Type;
                const cityName = job.cityName ?? job.CityName;
                const countryName = job.countryName ?? job.CountryName;
                const expertise = job.expertise ?? job.Expertise;
                const deadlineStatus = job.deadlineStatus ?? job.DeadlineStatus;
                const createdAt = job.createdAt ?? job.CreatedAt;
                const endedAt = job.endedAt ?? job.EndedAt;
                const createdBy = job.createdBy ?? job.CreatedBy;

                const statusMap = { Active: '🟢 Active', Aktiv: '🟢 Active', EndingSoon: '⏳ Ending soon', LastDay: '⚠️ Last day', Expired: '❌ Expired', 1: '⏳ Ending soon', 2: '⚠️ Last day', 3: '❌ Expired', 4: '🟢 Active' };
                const statusLabel = statusMap[deadlineStatus] ?? (typeof deadlineStatus === 'string' ? deadlineStatus : '');

                const formatDate = (d) => d ? new Date(d).toLocaleDateString() : '—';

                return (
                  <div key={jobId} className="job-list-one style-two position-relative border-style mb-20">
                    {statusLabel && (
                      <div className="mb-3">
                        <span className="badge" style={{ fontSize: '14px', fontWeight: 600, padding: '6px 12px', lineHeight: 1.2, backgroundColor: statusLabel.includes('Expired') ? '#fee2e2' : statusLabel.includes('Last day') ? '#fef3c7' : statusLabel.includes('Ending') ? '#dbeafe' : '#dcfce7', color: statusLabel.includes('Expired') ? '#b91c1c' : statusLabel.includes('Last day') ? '#b45309' : statusLabel.includes('Ending') ? '#1d4ed8' : '#166534' }}>{statusLabel}</span>
                      </div>
                    )}
                    <div className="row justify-content-between align-items-center">
                      <div className="col-md-5">
                        <div className="job-title d-flex align-items-center">
                          <div className="logo">
                            <img src={getImageUrl(profile)} alt="" className="m-auto" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', borderRadius: '50%', display: 'block' }} onError={(e) => { e.target.src = '/images/logo/media_29.png'; }} />
                          </div>
                          <div className="split-box1" style={{ minWidth: 0, overflow: 'hidden' }}>
                            <span className={`job-duration fw-500 ${formatJobTypeClass(jobType)}`}>{formatJobType(jobType)}</span>
                            <Link to={`/jobs/${jobId}`} className="title fw-500 tran3s text-truncate d-block" title={jobName}>{jobName}</Link>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4 col-sm-6">
                        <div className="job-location">
                          <span>{formatLocation(cityName, countryName) || '—'}</span>
                        </div>
                        {expertise && (
                          <div className="job-salary" style={{ fontSize: '22px', color: 'rgba(0,0,0,0.6)' }}>
                            <span className="fw-500 text-dark">{String(expertise).replace(/([A-Z])/g, ' $1').trim()}</span>
                          </div>
                        )}
                      </div>
                      <div className="col-md-3 col-sm-6">
                        <div className="d-flex flex-column align-items-md-end gap-2 xs-mt-20">
                          <div style={{ fontSize: '24px', color: 'rgba(0,0,0,0.6)' }}>
                            <span>{formatDate(createdAt)} – {formatDate(endedAt)}</span>
                          </div>
                          {createdBy && (
                            <span style={{ fontSize: '25px', color: 'rgba(0,0,0,0.6)' }}>By: {createdBy}</span>
                          )}
                          <Link to={`/jobs/${jobId}`} className="apply-btn text-center tran3s mt-2">APPLY</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </section>

      {!authState && (
      <section className="job-portal-intro">
        <div className="container">
          <div className="wrapper bottom-border pt-65 md-pt-50 pb-65 md-pb-50">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div className="text-center text-lg-start">
                  <h2>Most complete job portal.</h2>
                  <p className="text-md m0 md-pb-20">Signup and start find your job or talents.</p>
                </div>
              </div>
              <div className="col-lg-5">
                <ul className="btn-group style-none d-flex flex-wrap justify-content-center justify-content-lg-end">
                  <li className="me-2"><Link to="/jobs" className="btn-three">Looking for job?</Link></li>
                  <li className="ms-2"><Link to="/signup" className="btn-four">Post a job</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
    </div>
  );
};

export default CompanyDetails;
