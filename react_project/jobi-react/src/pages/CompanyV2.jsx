import React, { useEffect, useState, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated } from '../api/authService';

const API_BASE = 'http://localhost:5183';
const EMPLOYER_IMAGE_BASE = `${API_BASE}/assets/images/profile/`;

// Backend EmployerSort: Newest=1, JobCount=2
const SORT_NEWEST = 1;
const SORT_JOB_COUNT = 2;

const CompanyV2 = () => {
  const [authState, setAuthState] = useState(isAuthenticated());
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCompanies, setTotalCompanies] = useState(0);
  const [sort, setSort] = useState(SORT_NEWEST);
  const itemsPerPage = 18;
  const [keyword, setKeyword] = useState('');
  const [cityId, setCityId] = useState(0);
  const [countryId, setCountryId] = useState(0);
  const [jobCategoryId, setJobCategoryId] = useState(0);
  const [appliedFilters, setAppliedFilters] = useState({
    keyword: '',
    cityId: 0,
    countryId: 0,
    jobCategoryId: 0,
  });
  const [cities, setCities] = useState([]);
  const [countries, setCountries] = useState([]);
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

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

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [countriesRes, categoriesRes] = await Promise.all([
          fetch(`${API_BASE}/Countries`),
          fetch(`${API_BASE}/Categories?page=0&take=100`),
        ]);
        if (countriesRes.ok) setCountries(await countriesRes.json().then(d => Array.isArray(d) ? d : []));
        if (categoriesRes.ok) setCategories(await categoriesRes.json().then(d => Array.isArray(d) ? d : []));
      } catch (err) {
        console.error('Error fetching filter options:', err);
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

  useEffect(() => {
    const onAuthChange = () => setAuthState(isAuthenticated());
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  const fetchCompanies = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      params.append('page', currentPage); // backend 1-based
      params.append('take', itemsPerPage);
      params.append('sort', sort);
      if (appliedFilters.keyword?.trim()) params.append('Keyword', appliedFilters.keyword.trim());
      params.append('CityId', appliedFilters.cityId || 0);
      params.append('CountryId', appliedFilters.countryId || 0);
      params.append('JobCategoryId', appliedFilters.jobCategoryId || 0);

      const response = await fetch(`${API_BASE}/Employers?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        if (data && data.items) {
          setCompanies(data.items);
          setTotalCompanies(data.totalCount ?? 0);
        } else if (Array.isArray(data)) {
          setCompanies(data);
          setTotalCompanies(data.length);
        } else {
          setCompanies([]);
          setTotalCompanies(0);
        }
      } else {
        setCompanies([]);
        setTotalCompanies(0);
      }
    } catch (error) {
      console.error('Error fetching companies:', error);
      setCompanies([]);
      setTotalCompanies(0);
    } finally {
      setLoading(false);
    }
  }, [currentPage, sort, appliedFilters]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const handleSortChange = (e) => {
    setSort(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleApplyFilter = (e) => {
    e?.preventDefault();
    setAppliedFilters({
      keyword,
      cityId: Number(cityId) || 0,
      countryId: Number(countryId) || 0,
      jobCategoryId: Number(jobCategoryId) || 0,
    });
    setCurrentPage(1);
  };

  const handleResetFilter = (e) => {
    e?.preventDefault();
    setKeyword('');
    setCityId(0);
    setCountryId(0);
    setJobCategoryId(0);
    setAppliedFilters({ keyword: '', cityId: 0, countryId: 0, jobCategoryId: 0 });
    setCurrentPage(1);
  };

  const totalPages = Math.max(1, Math.ceil(totalCompanies / itemsPerPage));
  const startIndex = totalCompanies === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalCompanies);

  return (
    <div className="main-page-wrapper">
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">Companies</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">Find your desire company and get your dream job</p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>

      <section className="company-profiles pt-110 lg-pt-80 pb-160 xl-pb-150 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xl-3 col-lg-4">
              <button type="button" className="filter-btn w-100 pt-2 pb-2 h-auto fw-500 tran3s d-lg-none mb-40" data-bs-toggle="offcanvas" data-bs-target="#filteroffcanvas">
                <i className="bi bi-funnel"></i> Filter
              </button>
              <div className="filter-area-tab offcanvas offcanvas-start" id="filteroffcanvas">
                <button type="button" className="btn-close text-reset d-lg-none" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                <div className="main-title fw-500 text-dark">Filter By</div>
                <form onSubmit={handleApplyFilter} className="light-bg border-20 ps-4 pe-4 pt-25 pb-30 mt-20">
                  <div className="filter-block bottom-line pb-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseSemploye" role="button" aria-expanded="false">Search Company</a>
                    <div className="collapse show" id="collapseSemploye">
                      <div className="main-body">
                        <div className="input-box position-relative">
                          <input
                            type="text"
                            placeholder="Company Name"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                          />
                        </div>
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
                          onChange={(e) => { setCountryId(Number(e.target.value) || 0); setCityId(0); }}
                        >
                          <option value="0">All Countries</option>
                          {countries.map((c) => (
                            <option key={c.Id ?? c.id} value={c.Id ?? c.id}>{c.Name ?? c.name}</option>
                          ))}
                        </select>
                        <select
                          className="form-select mt-3"
                          value={cityId}
                          onChange={(e) => setCityId(Number(e.target.value) || 0)}
                        >
                          <option value="0">All Cities</option>
                          {cities.map((c) => (
                            <option key={c.Id ?? c.id} value={c.Id ?? c.id}>{c.Name ?? c.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseCategory" role="button" aria-expanded="false">Job Category</a>
                    <div className="collapse show" id="collapseCategory">
                      <div className="main-body">
                        <select
                          className="form-select"
                          value={jobCategoryId}
                          onChange={(e) => setJobCategoryId(Number(e.target.value) || 0)}
                        >
                          <option value="0">All Categories</option>
                          {categories.map((c) => (
                            <option key={c.Id ?? c.id} value={c.Id ?? c.id}>{c.Name ?? c.name}</option>
                          ))}
                        </select>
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
                  <div className="total-job-found">All <span className="text-dark fw-500">{totalCompanies}</span> compan{totalCompanies === 1 ? 'y' : 'ies'} found</div>
                  <div className="d-flex align-items-center">
                    <div className="short-filter d-flex align-items-center">
                      <div className="text-dark fw-500 me-2">Sort:</div>
                      <select className="form-select form-select-sm" style={{ width: 'auto', minWidth: '140px' }} value={sort} onChange={handleSortChange}>
                        <option value={SORT_NEWEST}>Newest</option>
                        <option value={SORT_JOB_COUNT}>Most Vacancies</option>
                      </select>
                    </div>
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 list-btn" title="List"><i className="bi bi-list"></i></button>
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 grid-btn active" title="Grid"><i className="bi bi-grid"></i></button>
                  </div>
                </div>

                <div className="accordion-box grid-style show">
                  {loading ? (
                    <div className="text-center py-5">
                      <div className="spinner-border" role="status" style={{ width: '2.5rem', height: '2.5rem', color: '#059669', borderWidth: '3px' }}>
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="text-muted mt-3 mb-0">Loading companies...</p>
                    </div>
                  ) : companies.length === 0 ? (
                    <div className="text-center py-5">
                      <p className="text-muted mb-0">No companies found.</p>
                    </div>
                  ) : (
                    <div className="row">
                      {companies.map((company) => {
                        const id = company.id ?? company.Id;
                        const profile = company.profile ?? company.Profile;
                        const name = company.name ?? company.Name ?? 'Company';
                        const cityName = company.cityName ?? company.CityName;
                        const countryName = company.countryName ?? company.CountryName;
                        const jobCount = company.jobCount ?? company.JobCount ?? 0;
                        const location = formatLocation(cityName, countryName);
                        return (
                          <div key={id} className="col-xxl-4 col-sm-6 d-flex">
                            <div className="candidate-profile-card fixed-size-card text-center grid-layout mb-25" style={{ display: 'flex', flexDirection: 'column' }}>
                              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
                                <div className="cadidate-avatar candidate-avatar-elegant position-relative d-block m-auto flex-shrink-0">
                                  <Link to={`/companies/${id}`} className="candidate-avatar-link d-inline-block">
                                    <img
                                      src={getImageUrl(profile)}
                                      alt={name}
                                      className="candidate-avatar-img"
                                      onError={(e) => { e.target.src = '/images/logo/media_29.png'; }}
                                    />
                                  </Link>
                                </div>
                                <h4 className="candidate-name mt-15 mb-0">
                                  <Link to={`/companies/${id}`} className="tran3s">{name}</Link>
                                </h4>
                                <div className="cadidate-skills-placeholder pt-15 pb-5" style={{ minHeight: '36px' }} aria-hidden="true" />
                                <div className="row gx-1">
                                  <div className="col-md-6">
                                    <div className="candidate-info mt-10">
                                      <span>Vacancies</span>
                                      <div>{jobCount}</div>
                                    </div>
                                  </div>
                                  <div className="col-md-6">
                                    <div className="candidate-info mt-10">
                                      <span>Location</span>
                                      <div>{location || '\u00A0'}</div>
                                    </div>
                                  </div>
                                </div>
                                <div style={{ marginTop: 'auto' }}>
                                  <div className="row gx-2 pt-25 sm-pt-10">
                                    <div className="col-md-6">
                                      <Link to={`/jobs?employerId=${id}`} className="profile-btn tran3s w-100 mt-5" onClick={handleRequireAuth}>View Jobs</Link>
                                    </div>
                                    <div className="col-md-6">
                                      <Link to={`/companies/${id}`} className="msg-btn tran3s w-100 mt-5" onClick={handleRequireAuth}>View Profile</Link>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {!loading && companies.length > 0 && (
                  <div className="pt-20 d-sm-flex align-items-center justify-content-between">
                    <p className="m0 order-sm-last text-center text-sm-start xs-pb-20">
                      Showing <span className="text-dark fw-500">{startIndex} to {endIndex}</span> of <span className="text-dark fw-500">{totalCompanies}</span> compan{totalCompanies === 1 ? 'y' : 'ies'}
                    </p>
                    {totalPages > 1 && (
                      <div className="d-flex justify-content-center">
                        <ul className="pagination-two d-flex align-items-center style-none">
                          {currentPage > 1 && (
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(currentPage - 1); }}><i className="bi bi-chevron-left"></i></a>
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
                                <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(pageNum); }}>{pageNum}</a>
                              </li>
                            );
                          })}
                          {currentPage < totalPages && (
                            <li>
                              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage(currentPage + 1); }}><i className="bi bi-chevron-right"></i></a>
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
    </div>
  );
};

export default CompanyV2;
