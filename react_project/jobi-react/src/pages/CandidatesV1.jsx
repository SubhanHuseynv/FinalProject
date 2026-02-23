import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authFetch } from '../api/api';
import { getProfileIdsFromToken, isAuthenticated } from '../api/authService';

const API_BASE = 'http://localhost:5183';
const CANDIDATE_IMAGE_BASE = `${API_BASE}/assets/images/profile/`;

// Backend CandidateSort: Newest=1, HighSalary=2, LowSalary=3
const SORT_NEWEST = 1;
const SORT_HIGH_SALARY = 2;
const SORT_LOW_SALARY = 3;

const CandidatesV1 = () => {
  const navigate = useNavigate();
  const [authState, setAuthState] = useState(isAuthenticated());
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCandidates, setTotalCandidates] = useState(0);
  const [sort, setSort] = useState(SORT_NEWEST);
  const itemsPerPage = 18;
  const [keyword, setKeyword] = useState('');
  const [skillIds, setSkillIds] = useState([]);
  const [cityId, setCityId] = useState('');
  const [countryId, setCountryId] = useState('');
  const [minExpectedSalary, setMinExpectedSalary] = useState(0);
  const [maxExpectedSalary, setMaxExpectedSalary] = useState(20000);
  const [appliedFilters, setAppliedFilters] = useState({
    keyword: '',
    skillIds: [],
    cityId: '',
    countryId: '',
    minExpectedSalary: 0,
    maxExpectedSalary: 20000,
  });

  const SALARY_MIN = 0;
  const SALARY_MAX = 20000;
  const SALARY_STEP = 1000;
  const [skills, setSkills] = useState([]);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [skillsError, setSkillsError] = useState(null);
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);
  const [savedCandidateIds, setSavedCandidateIds] = useState(new Set());
  const [savingCandidateId, setSavingCandidateId] = useState(null);
  const [saveError, setSaveError] = useState('');

  const openLoginModal = () => {
    if (typeof window === 'undefined') return false;
    const loginEl = document.getElementById('loginModal');
    if (loginEl && window.bootstrap?.Modal) {
      window.bootstrap.Modal.getOrCreateInstance(loginEl).show();
      return true;
    }
    return false;
  };

  const handleRequireAuth = (e) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
      e.preventDefault();
      setTimeout(() => {
        if (!openLoginModal()) {
          navigate('/', { state: { openLoginModal: true }, replace: false });
        }
      }, 0);
    }
  };

  const { employerId } = getProfileIdsFromToken();

  const fetchSavedCandidates = useCallback(async () => {
    if (!employerId) return;

    try {
      const res = await authFetch(`/SavedCandidates/${employerId}`, {}, { logoutOnAuthFailure: false });
      if (!res.ok) return;

      const data = await res.json();
      if (!Array.isArray(data)) return;

      setSavedCandidateIds(new Set(data.map((item) => item.candidateId)));
    } catch {
    }
  }, [employerId]);

  useEffect(() => {
    const fetchOptions = async () => {
      setSkillsLoading(true);
      setSkillsError(null);
      try {
        const [skillsRes, countriesRes] = await Promise.all([
          fetch(`${API_BASE}/Skills`),
          fetch(`${API_BASE}/Countries`),
        ]);
        if (skillsRes.ok) {
          const data = await skillsRes.json();
          setSkills(Array.isArray(data) ? data : []);
        } else {
          setSkillsError(`Skills: ${skillsRes.status} ${skillsRes.statusText}`);
          setSkills([]);
        }
        if (countriesRes.ok) setCountries(await countriesRes.json());
      } catch (err) {
        console.error('Error fetching filter options:', err);
        setSkillsError(err?.message || 'Failed to load skills');
        setSkills([]);
      } finally {
        setSkillsLoading(false);
      }
    };
    fetchOptions();
  }, []);

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const url = countryId ? `${API_BASE}/Cities?countryId=${countryId}` : `${API_BASE}/Cities`;
        const res = await fetch(url);
        if (res.ok) setCities(await res.json().then(d => Array.isArray(d) ? d : []));
        else setCities([]);
      } catch (err) {
        console.error('Error fetching cities:', err);
        setCities([]);
      }
    };
    fetchCities();
  }, [countryId]);

  const fetchCandidates = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.append('page', currentPage); // backend 1-based
      params.append('take', itemsPerPage);
      params.append('sort', sort);
      if (appliedFilters.keyword?.trim()) params.append('Keyword', appliedFilters.keyword.trim());
      if (appliedFilters.cityId) params.append('CityId', appliedFilters.cityId);
      if (appliedFilters.countryId) params.append('CountryId', appliedFilters.countryId);
      params.append('MinExpectedSalary', appliedFilters.minExpectedSalary);
      params.append('MaxExpectedSalary', appliedFilters.maxExpectedSalary);
      appliedFilters.skillIds.forEach((id) => params.append('SkillIds', id));

      const response = await fetch(`${API_BASE}/Candidates?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        if (data && data.items) {
          setCandidates(data.items);
          setTotalCandidates(data.totalCount ?? 0);
        } else if (Array.isArray(data)) {
          setCandidates(data);
          setTotalCandidates(data.length);
        } else {
          setCandidates([]);
          setTotalCandidates(0);
        }
      } else {
        setCandidates([]);
        setTotalCandidates(0);
      }
    } catch (error) {
      console.error('Error fetching candidates:', error);
      setCandidates([]);
      setTotalCandidates(0);
    } finally {
      setLoading(false);
    }
  }, [currentPage, sort, appliedFilters]);

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  useEffect(() => {
    fetchSavedCandidates();
  }, [fetchSavedCandidates]);

  useEffect(() => {
    const onAuthChange = () => setAuthState(isAuthenticated());
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  const handleSaveCandidate = async (e, candidateId) => {
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    if (!isAuthenticated) {
      handleRequireAuth(e);
      return;
    }

    e.preventDefault();
    setSaveError('');

    if (!employerId) {
      setSaveError('Employer id not found. Please log in again.');
      return;
    }

    const isSaved = savedCandidateIds.has(candidateId);

    try {
      setSavingCandidateId(candidateId);
      const res = await authFetch(
        `/SavedCandidates/${employerId}/${candidateId}`,
        { method: isSaved ? 'DELETE' : 'POST' },
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const text = await res.text();
        let parsed = null;
        try {
          parsed = text ? JSON.parse(text) : null;
        } catch {
          parsed = null;
        }
        throw new Error(
          parsed?.messages ||
          parsed?.message ||
          (isSaved ? 'Failed to remove saved candidate.' : 'Failed to save candidate.')
        );
      }

      setSavedCandidateIds((prev) => {
        const next = new Set(prev);
        if (isSaved) next.delete(candidateId);
        else next.add(candidateId);
        return next;
      });
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : (isSaved ? 'Failed to remove saved candidate.' : 'Failed to save candidate.')
      );
    } finally {
      setSavingCandidateId(null);
    }
  };

  const handleSortChange = (e) => {
    setSort(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleApplyFilter = (e) => {
    e?.preventDefault();
    setAppliedFilters({
      keyword,
      skillIds: [...skillIds],
      cityId,
      countryId,
      minExpectedSalary,
      maxExpectedSalary,
    });
    setCurrentPage(1);
  };

  const handleResetFilter = (e) => {
    e?.preventDefault();
    setKeyword('');
    setSkillIds([]);
    setCityId('');
    setCountryId('');
    setMinExpectedSalary(0);
    setMaxExpectedSalary(20000);
    setAppliedFilters({
      keyword: '',
      skillIds: [],
      cityId: '',
      countryId: '',
      minExpectedSalary: 0,
      maxExpectedSalary: 20000,
    });
    setCurrentPage(1);
  };

  const formatSalary = (min, max) => {
    const hasMin = min != null && min !== 0;
    const hasMax = max != null && max !== 0;
    if (hasMin && hasMax) {
      return `$${Number(min).toLocaleString()}-$${Number(max).toLocaleString()}/yr`;
    }
    if (hasMin) return `$${Number(min).toLocaleString()}/yr`;
    if (hasMax) return `$${Number(max).toLocaleString()}/yr`;
    return null;
  };

  const formatLocation = (cityName, countryName) => {
    if (cityName && countryName) {
      return `${cityName}, ${countryName}`;
    }
    if (cityName) return cityName;
    if (countryName) return countryName;
    return '';
  };

  const getImageUrl = (profile) => {
    if (profile) {
      return profile.startsWith('http') ? profile : `${CANDIDATE_IMAGE_BASE}${profile}`;
    }
    return '/images/candidates/img_01.jpg';
  };

  const totalPages = Math.ceil(totalCandidates / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalCandidates);

  return (
    <>
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">Candidates</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20 mb-35 lg-mb-20">Find you desire talents & make your work done</p>
              </div>
            </div>
            <div className="position-relative">
              <div className="row">
                <div className="col-xl-9 col-lg-8 m-auto">
                  <div className="job-search-one position-relative">
                    <form onSubmit={handleApplyFilter}>
                      <div className="row">
                        <div className="col-md-9">
                          <div className="input-box">
                            <div className="label">Search by keyword</div>
                            <input
                              type="text"
                              className="form-control keyword"
                              placeholder="Name, headline, skills..."
                              value={keyword}
                              onChange={(e) => setKeyword(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-3">
                          <button type="submit" className="fw-500 text-uppercase h-100 tran3s search-btn w-100">Search</button>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>

      <section className="candidates-profile pt-110 lg-pt-80 pb-160 xl-pb-150 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <button type="button" className="filter-btn w-100 pt-2 pb-2 h-auto fw-500 tran3s d-lg-none mb-40" data-bs-toggle="offcanvas" data-bs-target="#filteroffcanvas">
                <i className="bi bi-funnel"></i>
                Filter
              </button>
              <div className="filter-area-tab offcanvas offcanvas-start" id="filteroffcanvas">
                <button type="button" className="btn-close text-reset d-lg-none" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                <div className="main-title fw-500 text-dark">Filter By</div>
                <form onSubmit={handleApplyFilter} className="light-bg border-20 ps-4 pe-4 pt-25 pb-30 mt-20">
                  <div className="filter-block bottom-line pb-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseKeyword" role="button" aria-expanded="false">Name or Keyword</a>
                    <div className="collapse show" id="collapseKeyword">
                      <div className="main-body">
                        <div className="input-box position-relative">
                          <input
                            type="text"
                            placeholder="Name or keyword"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseSkills" role="button" aria-expanded="false">Skills</a>
                    <div className="collapse show" id="collapseSkills">
                      <div className="main-body">
                        <ul className="style-none filter-input">
                          {skills.map((s) => {
                            const sid = s.Id ?? s.id;
                            return (
                              <li key={sid}>
                                <input
                                  type="checkbox"
                                  id={`skill-${sid}`}
                                  checked={skillIds.includes(sid)}
                                  onChange={() => {
                                    setSkillIds((prev) =>
                                      prev.includes(sid) ? prev.filter((id) => id !== sid) : [...prev, sid]
                                    );
                                  }}
                                />
                                <label htmlFor={`skill-${sid}`}>{s.Name ?? s.name}</label>
                              </li>
                            );
                          })}
                          {skillsLoading && <li className="text-muted">Loading...</li>}
                          {!skillsLoading && skillsError && <li className="text-danger small">{skillsError}</li>}
                          {!skillsLoading && !skillsError && skills.length === 0 && <li className="text-muted small">No skills available</li>}
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseLocation" role="button" aria-expanded="false">Location</a>
                    <div className="collapse show" id="collapseLocation">
                      <div className="main-body">
                        <select
                          className="form-select"
                          value={countryId}
                          onChange={(e) => {
                            setCountryId(e.target.value);
                            setCityId('');
                          }}
                        >
                          <option value="">All Countries</option>
                          {countries.map((c) => (
                            <option key={c.Id ?? c.id} value={c.Id ?? c.id}>{c.Name ?? c.name}</option>
                          ))}
                        </select>
                        <select
                          className="form-select mt-3"
                          value={cityId}
                          onChange={(e) => setCityId(e.target.value)}
                        >
                          <option value="">All Cities</option>
                          {cities.map((c) => (
                            <option key={c.id ?? c.Id} value={c.id ?? c.Id}>{c.Name ?? c.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseSalary" role="button" aria-expanded="false">Expected Salary Range</a>
                    <div className="collapse show" id="collapseSalary">
                      <div className="main-body">
                        <div className="salary-range-display fw-500 mb-3 text-dark">
                          ${Number(minExpectedSalary).toLocaleString()} - ${Number(maxExpectedSalary).toLocaleString()}
                        </div>
                        <div className="mb-3">
                          <label className="form-label small">Min</label>
                          <input
                            type="range"
                            className="form-range"
                            min={SALARY_MIN}
                            max={SALARY_MAX}
                            step={SALARY_STEP}
                            value={minExpectedSalary}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setMinExpectedSalary(Math.min(val, maxExpectedSalary));
                            }}
                          />
                        </div>
                        <div>
                          <label className="form-label small">Max</label>
                          <input
                            type="range"
                            className="form-range"
                            min={SALARY_MIN}
                            max={SALARY_MAX}
                            step={SALARY_STEP}
                            value={maxExpectedSalary}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              setMaxExpectedSalary(Math.max(val, minExpectedSalary));
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="d-flex gap-2 mt-30">
                    <button type="submit" className="btn-ten fw-500 text-white flex-grow-1 text-center tran3s">Apply Filter</button>
                    <button type="button" onClick={handleResetFilter} className="btn-three fw-500 tran3s flex-grow-1">Reset Filter</button>
                  </div>
                </form>
              </div>
            </div>

            <div className="col-xl-9 col-lg-8">
              <div className="ms-xxl-5 ms-xl-3">
                <div className="upper-filter d-flex justify-content-between align-items-center mb-20">
                  <div className="total-job-found">All <span className="text-dark fw-500">{totalCandidates}</span> candidates found</div>
                  <div className="d-flex align-items-center">
                    <div className="short-filter d-flex align-items-center">
                      <div className="text-dark fw-500 me-2">Sort:</div>
                      <select className="candidates-sort-select" value={sort} onChange={handleSortChange}>
                        <option value={SORT_NEWEST}>Newest</option>
                        <option value={SORT_HIGH_SALARY}>Salary: High to Low</option>
                        <option value={SORT_LOW_SALARY}>Salary: Low to High</option>
                      </select>
                    </div>
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 list-btn active" title="Active List"><i className="bi bi-list"></i></button>
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 grid-btn" title="Active Grid"><i className="bi bi-grid"></i></button>
                  </div>
                </div>
                {saveError && (
                  <div className="alert alert-danger py-2" role="alert">
                    {saveError}
                  </div>
                )}

                <div className="accordion-box grid-style show">
                  {loading ? (
                    <div className="text-center py-5">
                      <div className="spinner-border" role="status" style={{ width: '2.5rem', height: '2.5rem', color: '#059669', borderWidth: '3px' }}>
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="text-muted mt-3 mb-0" style={{ fontSize: '15px' }}>Loading candidates...</p>
                    </div>
                  ) : candidates.length === 0 ? (
                    <div className="text-center py-5">
                      <p className="text-muted mb-0" style={{ fontSize: '16px' }}>No candidates found.</p>
                    </div>
                  ) : (
                    <div className="row">
                      {candidates.map((candidate) => (
                        <div key={candidate.id} className="col-xxl-4 col-sm-6 d-flex">
                          <div className="candidate-profile-card fixed-size-card text-center grid-layout mb-25" style={{ display: 'flex', flexDirection: 'column' }}>
                            <a
                              href="#"
                              className={`save-btn tran3s ${savedCandidateIds.has(candidate.id) ? 'text-danger' : ''}`}
                              onClick={(e) => handleSaveCandidate(e, candidate.id)}
                              aria-label="Save candidate"
                              title={savedCandidateIds.has(candidate.id) ? 'Saved' : 'Save candidate'}
                            >
                              <i className={`bi ${savedCandidateIds.has(candidate.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                              {savingCandidateId === candidate.id && <span className="ms-1 spinner-border spinner-border-sm" role="status"></span>}
                            </a>
                            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
                            <div className="cadidate-avatar candidate-avatar-elegant position-relative d-block m-auto flex-shrink-0">
                              <Link to={`/candidates/${candidate.id}`} className="candidate-avatar-link d-inline-block">
                                <img 
                                  src={getImageUrl(candidate.profile)} 
                                  alt={`${candidate.name} ${candidate.surname}`} 
                                  className="candidate-avatar-img"
                                  onError={(e) => { e.target.src = '/images/candidates/img_01.jpg'; }}
                                />
                              </Link>
                            </div>
                            <h4 className="candidate-name mt-15 mb-0">
                              <Link to={`/candidates/${candidate.id}`} className="tran3s" title={`${candidate.name || ''} ${candidate.surname || ''}`.trim()}>
                                {candidate.name} {candidate.surname}
                              </Link>
                            </h4>
                            <div className="candidate-post" title={candidate.headline || 'Professional'}>{candidate.headline || 'Professional'}</div>
                            {(candidate.getSkills && candidate.getSkills.length > 0) ? (
                              <ul className="cadidate-skills style-none d-flex flex-wrap align-items-center justify-content-start gap-1 pt-15 pb-5 w-100">
                                {candidate.getSkills.slice(0, 3).map((skill, index) => (
                                  <li key={index} title={skill.name ?? skill.Name}>{skill.name ?? skill.Name}</li>
                                ))}
                                {candidate.getSkills.length > 3 && (
                                  <li className="more">+{candidate.getSkills.length - 3}</li>
                                )}
                              </ul>
                            ) : (
                              <div className="cadidate-skills-placeholder pt-15 pb-5" style={{ minHeight: '36px' }} aria-hidden="true" />
                            )}
                            <div className="row gx-1">
                              <div className="col-md-6">
                                <div className="candidate-info mt-10">
                                  <span>Salary</span>
                                  <div>{formatSalary(candidate.minExpectedSalary, candidate.maxExpectedSalary) ?? '\u00A0'}</div>
                                </div>
                              </div>
                              <div className="col-md-6">
                                <div className="candidate-info mt-10">
                                  <span>Location</span>
                                  <div>{formatLocation(candidate.cityName, candidate.countryName) || '\u00A0'}</div>
                                </div>
                              </div>
                            </div>
                            <div style={{ marginTop: 'auto' }}>
                            <div className="row gx-2 pt-25 sm-pt-10">
                              <div className="col-md-6">
                                <Link to={`/candidates/${candidate.id}`} className="profile-btn tran3s w-100 mt-5" onClick={handleRequireAuth}>View Profile</Link>
                              </div>
                              <div className="col-md-6">
                                <Link to={`/candidates/${candidate.id}`} className="msg-btn tran3s w-100 mt-5" onClick={handleRequireAuth}>Message</Link>
                              </div>
                            </div>
                            </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {!loading && candidates.length > 0 && (
                  <div className="pt-20 d-sm-flex align-items-center justify-content-between">
                    <p className="m0 order-sm-last text-center text-sm-start xs-pb-20">
                      Showing <span className="text-dark fw-500">{startIndex} to {endIndex}</span> of <span className="text-dark fw-500">{totalCandidates}</span>
                    </p>
                    {totalPages > 1 && (
                      <div className="d-flex justify-content-center">
                        <ul className="pagination-two d-flex align-items-center style-none">
                          {currentPage > 1 && (
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(currentPage - 1); }}>
                                <i className="bi bi-chevron-left"></i>
                              </a>
                            </li>
                          )}
                          {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                            let pageNum;
                            if (totalPages <= 5) {
                              pageNum = i + 1;
                            } else if (currentPage <= 3) {
                              pageNum = i + 1;
                            } else if (currentPage >= totalPages - 2) {
                              pageNum = totalPages - 4 + i;
                            } else {
                              pageNum = currentPage - 2 + i;
                            }
                            return (
                              <li key={pageNum} className={currentPage === pageNum ? 'active' : ''}>
                                <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(pageNum); }}>
                                  {pageNum}
                                </a>
                              </li>
                            );
                          })}
                          {currentPage < totalPages && (
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(currentPage + 1); }}>
                                <i className="bi bi-chevron-right"></i>
                              </a>
                            </li>
                          )}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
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
    </>
  );
};

export default CandidatesV1;
