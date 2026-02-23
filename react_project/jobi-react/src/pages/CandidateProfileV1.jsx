import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { isAuthenticated } from '../api/authService';

const API_BASE = 'http://localhost:5183';
const PROFILE_BASE = `${API_BASE}/assets/images/profile/`;
const CV_BASE = `${API_BASE}/assets/cvs/`;

const CandidateProfileV1 = () => {
  const { id } = useParams();
  const [authState, setAuthState] = useState(isAuthenticated());
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getImageUrl = (profile) => {
    if (profile && profile.startsWith('http')) return profile;
    if (profile) return `${PROFILE_BASE}${profile}`;
    return '/images/candidates/img_01.jpg';
  };

  const formatLocation = (cityName, countryName) => {
    if (cityName && countryName) return `${cityName}, ${countryName}`;
    if (cityName) return cityName;
    if (countryName) return countryName;
    return '—';
  };

  const formatSalary = (min, max) => {
    if (min == null && max == null) return null;
    if (min != null && max != null) return `$${min.toLocaleString()}-$${max.toLocaleString()}/month`;
    if (min != null) return `$${min.toLocaleString()}+/month`;
    return `Up to $${max?.toLocaleString()}/month`;
  };

  const formatDate = (d) => {
    if (!d) return '—';
    const date = typeof d === 'string' ? new Date(d) : d;
    return date.toLocaleDateString('en-US', { month: '2-digit', year: 'numeric' });
  };

  useEffect(() => {
    if (typeof window !== 'undefined') window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    const onAuthChange = () => setAuthState(isAuthenticated());
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  useEffect(() => {
    const fetchCandidate = async () => {
      if (!id) {
        setLoading(false);
        setError('Candidate ID is required');
        return;
      }
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_BASE}/Candidates/${id}`);
        if (response.ok) {
          const data = await response.json();
          setCandidate(data);
        } else {
          setCandidate(null);
          setError(response.status === 404 ? 'Candidate not found' : 'Failed to load candidate');
        }
      } catch (err) {
        console.error('Error fetching candidate:', err);
        setCandidate(null);
        setError('Failed to load candidate');
      } finally {
        setLoading(false);
      }
    };
    fetchCandidate();
  }, [id]);

  if (loading) {
    return (
      <div className="main-page-wrapper">
        <div className="inner-banner-one position-relative">
          <div className="container">
            <div className="text-center py-5">
              <div className="spinner-border" role="status" style={{ width: '2.5rem', height: '2.5rem', color: '#059669', borderWidth: '3px' }}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-white mt-3 mb-0">Loading candidate...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !candidate) {
    return (
      <div className="main-page-wrapper">
        <div className="inner-banner-one position-relative">
          <div className="container">
            <div className="text-center py-5">
              <p className="text-white mb-3">{error || 'Candidate not found'}</p>
              <Link to="/candidates" className="btn-ten fw-500 text-white">Back to Candidates</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const name = `${candidate.name ?? candidate.Name ?? ''} ${candidate.surname ?? candidate.Surname ?? ''}`.trim() || 'Candidate';
  const headline = candidate.headline ?? candidate.Headline ?? 'Professional';
  const profileImg = candidate.profile ?? candidate.Profile;
  const cityName = candidate.cityName ?? candidate.CityName;
  const countryName = candidate.countryName ?? candidate.CountryName;
  const overview = candidate.overview ?? candidate.Overview;
  const email = candidate.email ?? candidate.Email;
  const age = candidate.age ?? candidate.Age;
  const gender = candidate.gender ?? candidate.Gender;
  const minSalary = candidate.minExpectedSalary ?? candidate.MinExpectedSalary;
  const maxSalary = candidate.maxExpectedSalary ?? candidate.MaxExpectedSalary;
  const links = candidate.links ?? candidate.Links ?? [];
  const cv = candidate.cv ?? candidate.Cv;
  const skills = candidate.getSkills ?? candidate.GetSkills ?? [];
  const experiences = candidate.getExperience ?? candidate.GetExperience ?? [];
  const educations = candidate.getEducation ?? candidate.GetEducation ?? [];

  const mapQuery = formatLocation(cityName, countryName) || 'World';
  const mapSrc = `https://maps.google.com/maps?width=600&height=400&hl=en&q=${encodeURIComponent(mapQuery)}&t=&z=12&ie=UTF8&iwloc=B&output=embed`;
  const cvUrl = cv ? (cv.startsWith('http') ? cv : `${CV_BASE}${cv}`) : null;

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
                <p className="text-lg text-white mt-15">{headline}</p>
                <ul className="style-none d-flex justify-content-center page-pagination mt-15">
                  <li><Link to="/jobs">Jobs</Link></li>
                  <li><i className="bi bi-chevron-right"></i></li>
                  <li><Link to="/candidates">Candidates</Link></li>
                  <li><i className="bi bi-chevron-right"></i></li>
                  <li>{name}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>

      <section className="candidates-profile pt-100 lg-pt-70 pb-150 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xxl-9 col-lg-8">
              <div className="candidates-profile-details me-xxl-5 pe-xxl-4">
                {overview && (
                  <div className="inner-card border-style mb-65 lg-mb-40">
                    <h3 className="title">Overview</h3>
                    <p style={{ whiteSpace: 'pre-wrap' }}>{overview}</p>
                  </div>
                )}

                {educations.length > 0 && (
                  <div className="inner-card border-style mb-75 lg-mb-50">
                    <h3 className="title">Education</h3>
                    <div className="time-line-data position-relative pt-15">
                      {educations.map((edu, idx) => {
                        const degree = edu.degree ?? edu.Degree;
                        const field = edu.field ?? edu.Field;
                        const school = edu.schoolName ?? edu.SchoolName;
                        const desc = edu.description ?? edu.Description;
                        const start = edu.startDate ?? edu.StartDate;
                        const end = edu.endDate ?? edu.EndDate;
                        return (
                          <div key={edu.id ?? idx} className="info position-relative">
                            <div className="numb fw-500 rounded-circle d-flex align-items-center justify-content-center">{idx + 1}</div>
                            <div className="text_1 fw-500">{school || '—'}</div>
                            <h4>{[degree, field].filter(Boolean).join(' – ') || '—'}</h4>
                            <p className="text-muted small mb-1">{formatDate(start)} – {formatDate(end)}</p>
                            {desc && <p className="mb-0">{desc}</p>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {skills.length > 0 && (
                  <div className="inner-card border-style mb-75 lg-mb-50">
                    <h3 className="title">Skills</h3>
                    <ul className="style-none skill-tags d-flex flex-wrap pb-25">
                      {skills.map((s, idx) => (
                        <li key={s.id ?? idx}>{s.name ?? s.Name}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {experiences.length > 0 && (
                  <div className="inner-card border-style mb-60 lg-mb-50">
                    <h3 className="title">Work Experience</h3>
                    <div className="time-line-data position-relative pt-15">
                      {experiences.map((exp, idx) => {
                        const title = exp.title ?? exp.Title;
                        const company = exp.company ?? exp.Company;
                        const desc = exp.description ?? exp.Description;
                        const start = exp.startDate ?? exp.StartDate;
                        const end = exp.endDate ?? exp.EndDate;
                        const isCurrent = exp.isCurrent ?? exp.IsCurrent;
                        const dateRange = isCurrent ? `${formatDate(start)} – Present` : `${formatDate(start)} – ${formatDate(end)}`;
                        return (
                          <div key={exp.id ?? idx} className="info position-relative">
                            <div className="numb fw-500 rounded-circle d-flex align-items-center justify-content-center">{idx + 1}</div>
                            <div className="text_1 fw-500">{dateRange}</div>
                            <h4>{title}{company ? ` (${company})` : ''}</h4>
                            {desc && <p>{desc}</p>}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {!overview && educations.length === 0 && skills.length === 0 && experiences.length === 0 && (
                  <p className="text-muted">No additional information available.</p>
                )}
              </div>
            </div>

            <div className="col-xxl-3 col-lg-4">
              <div className="cadidate-profile-sidebar ms-xl-5 ms-xxl-0 md-mt-60">
                <div className="cadidate-bio bg-wrapper bg-color mb-60 md-mb-40">
                  <div className="pt-25">
                    <div className="cadidate-avatar m-auto" style={{ width: '140px', height: '140px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto' }}>
                      <img src={getImageUrl(profileImg)} alt={name} className="rounded-circle w-100 h-100" style={{ objectFit: 'cover' }} onError={(e) => { e.target.src = '/images/candidates/img_01.jpg'; }} />
                    </div>
                  </div>
                  <h3 className="cadidate-name text-center">{name}</h3>
                  <p className="text-center text-muted small mb-3">{headline}</p>
                  {links && links.length > 0 && links[0] && (
                    <div className="text-center pb-3">
                      <a
                        href={links[0].startsWith('http') ? links[0] : `https://${links[0]}`}
                        target="_blank"
                        rel="noreferrer"
                        className="invite-btn fw-500 d-inline-block"
                        style={{ textDecoration: 'none' }}
                      >
                        Visit my channel
                      </a>
                    </div>
                  )}
                  <ul className="style-none">
                    {(cityName || countryName) && (
                      <li>
                        <span>Location: </span>
                        <div>{formatLocation(cityName, countryName)}</div>
                      </li>
                    )}
                    {age > 0 && (
                      <li>
                        <span>Age: </span>
                        <div>{age}</div>
                      </li>
                    )}
                    {email && (
                      <li>
                        <span>Email: </span>
                        <div><a href={`mailto:${email}`}>{email}</a></div>
                      </li>
                    )}
                    {gender && (
                      <li>
                        <span>Gender: </span>
                        <div>{gender}</div>
                      </li>
                    )}
                    {(minSalary != null || maxSalary != null) && (
                      <li>
                        <span>Expected Salary: </span>
                        <div>{formatSalary(minSalary, maxSalary) ?? '—'}</div>
                      </li>
                    )}
                    {links && links.length > 0 && (
                      <li>
                        <span>Social:</span>
                        <div>
                          {links.slice(0, 4).map((url, idx) => (
                            <a key={idx} href={url.startsWith('http') ? url : `https://${url}`} className="me-3" target="_blank" rel="noreferrer"><i className="bi bi-link-45deg"></i></a>
                          ))}
                        </div>
                      </li>
                    )}
                  </ul>
                  {cvUrl && (
                    <a href={cvUrl} target="_blank" rel="noreferrer" className="btn-ten fw-500 text-white w-100 text-center tran3s mt-15">Download CV</a>
                  )}
                </div>

                {(cityName || countryName) && (
                  <>
                    <h4 className="sidebar-title">Location</h4>
                    <div className="map-area mb-60 md-mb-40" style={{ height: '200px', borderRadius: '12px', overflow: 'hidden' }}>
                      <div className="gmap_canvas h-100 w-100">
                        <iframe className="gmap_iframe h-100 w-100" title="Candidate location" src={mapSrc} style={{ border: 0 }}></iframe>
                      </div>
                    </div>
                  </>
                )}

                <h4 className="sidebar-title">Contact {name.split(' ')[0] || 'Candidate'}</h4>
                <div className="email-form bg-wrapper bg-color">
                  <p className="mb-3">Your email address & profile will be shown to the recipient.</p>
                  <form action="#" onSubmit={(e) => e.preventDefault()}>
                    <div className="d-sm-flex mb-25">
                      <label htmlFor="contact-name">Name</label>
                      <input type="text" id="contact-name" placeholder="Your name" />
                    </div>
                    <div className="d-sm-flex mb-25">
                      <label htmlFor="contact-email">Email</label>
                      <input type="email" id="contact-email" placeholder="Your email" required />
                    </div>
                    <div className="d-sm-flex mb-25 xs-mb-10">
                      <label htmlFor="contact-message">Message</label>
                      <textarea id="contact-message" placeholder="Your message"></textarea>
                    </div>
                    <div className="d-sm-flex">
                      <label htmlFor=""></label>
                      <button type="submit" className="btn-ten fw-500 text-white flex-fill text-center tran3s">Send</button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!authState && (
      <section className="job-portal-intro">
        <div className="container">
          <div className="wrapper bottom-border top-border pt-65 md-pt-50 pb-65 md-pb-50">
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

export default CandidateProfileV1;
