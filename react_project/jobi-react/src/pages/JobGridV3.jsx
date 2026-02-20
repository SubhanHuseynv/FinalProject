import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';


const BASE_URL = "http://localhost:5183";
const EMPLOYER_IMAGE_BASE = `${BASE_URL}/assets/images/profile/`;

const JobGridV3 = () => {


  const [Profil, setProfil] = useState("avatar2.png");
  const [JobType, setJobType] = useState("");
  const [Name, setName] = useState("");
  const [minSalary, setminSalary] = useState(200);
  const [maxSalary, setmaxSalary] = useState(200);
  // const [SalaryRange, setSalaryRange] = useState("");
  const [City, setCity] = useState("");
  const [Country, setCountry] = useState("");
  const [jobs, setJobs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [categoryInput, setCategoryInput] = useState("");
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  
  // New states for input values and active filters
  const [tempSearchTerm, setTempSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("");
  const [modalKeyword, setModalKeyword] = useState("");
  const [activeCountry, setActiveCountry] = useState("");
  const [activeCity, setActiveCity] = useState("");
  const [activeEmployerId, setActiveEmployerId] = useState("");
  
  // Sort state
  const [sort, setSort] = useState(0); // 0: Newest
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortOptions = [
    { value: 0, label: "Newest" },
    { value: 1, label: "Oldest" },
    { value: 2, label: "Lowest Salary" },
    { value: 3, label: "Highest Salary" }
  ];
  
  // Custom dropdown state
  const [isModalCategoryOpen, setIsModalCategoryOpen] = useState(false);
  const [modalVisibleCount, setModalVisibleCount] = useState(10);
  
  const [isModalCountryOpen, setIsModalCountryOpen] = useState(false);
  const [modalCountryVisibleCount, setModalCountryVisibleCount] = useState(10);

  const [isModalCityOpen, setIsModalCityOpen] = useState(false);
  const [modalCityVisibleCount, setModalCityVisibleCount] = useState(10);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20;
  const [totalJobsCount, setTotalJobsCount] = useState(0);

  const [selectedJobTypes, setSelectedJobTypes] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState([]);
  const [salaryRange, setSalaryRange] = useState({ min: 0, max: 20000 });
  
  // Temp states for modal filters
  const [tempCategory, setTempCategory] = useState("");
  const [tempCountry, setTempCountry] = useState("");
  const [tempCity, setTempCity] = useState("");
  const [tempJobTypes, setTempJobTypes] = useState([]);
  const [tempExperience, setTempExperience] = useState([]);
  const [tempSalaryRange, setTempSalaryRange] = useState({ min: 0, max: 20000 });

  const maxPrice = 20000;
  const priceGap = 500;

  const handleSalaryChange = (e) => {
    const value = parseInt(e.target.value);
    const isMin = e.target.classList.contains("range-min");

    setTempSalaryRange(prev => {
      if (isMin) {
        // Changing Min
        if (prev.max - value < priceGap) return prev; // Maintain gap
        return { ...prev, min: value };
      } else {
        // Changing Max
        if (value - prev.min < priceGap) return prev; // Maintain gap
        return { ...prev, max: value };
      }
    });
  };

  const handleJobTypeChange = (e) => {
    const value = e.target.value;
    setTempJobTypes(prev => 
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const handleExperienceChange = (e) => {
    const value = e.target.value;
    setTempExperience(prev => 
      prev.includes(value) ? prev.filter(item => item !== value) : [...prev, value]
    );
  };

  const handleApplyFilter = () => {
    setSearchTerm(modalKeyword);
    setActiveCategory(tempCategory);
    setActiveCountry(tempCountry);
    setActiveCity(tempCity);
    setSelectedJobTypes(tempJobTypes);
    setSelectedExperience(tempExperience);
    setSalaryRange(tempSalaryRange);
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setActiveCategory("");
    setActiveCountry("");
    setActiveCity("");
    setActiveEmployerId("");
    setSelectedJobTypes([]);
    setSelectedExperience([]);
    setSalaryRange({ min: 0, max: 20000 });
    setModalKeyword("");
    setTempCategory("");
    setTempCountry("");
    setTempCity("");
    setTempJobTypes([]);
    setTempExperience([]);
    setTempSalaryRange({ min: 0, max: 20000 });
    setCurrentPage(1);
    if (location.search) navigate('/job-grid-v3', { replace: true });
    if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
      const modalEl = document.getElementById('filterPopUp');
      if (modalEl) {
        const modal = window.bootstrap.Modal.getOrCreateInstance(modalEl);
        modal.hide();
      }
    }
  };

  useEffect(() => {
    setModalKeyword(searchTerm);
    setTempCategory(activeCategory);
    setTempCountry(activeCountry);
    setTempCity(activeCity);
    setTempJobTypes(selectedJobTypes);
    setTempExperience(selectedExperience);
    setTempSalaryRange(salaryRange);
  }, [searchTerm, activeCategory, activeCountry, activeCity, selectedJobTypes, selectedExperience, salaryRange]);

  const location = useLocation();
  const navigate = useNavigate();

  // Read employerId from URL (e.g. from CompanyV2 "View Jobs")
  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const employerId = searchParams.get("employerId") || "";
    setActiveEmployerId(employerId);
  }, [location.search]);

  useEffect(() => {
    if (location?.state) {
      if (location.state.scrollTop && typeof window !== 'undefined') {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
      if (location.state.searchTerm) {
        setSearchTerm(location.state.searchTerm);
        setTempSearchTerm(location.state.searchTerm);
      }
    }
  }, [location]);

  // Handle category from URL query params
  useEffect(() => {
    if (categories.length > 0) {
      const searchParams = new URLSearchParams(location.search);
      const categoryId = searchParams.get("categoryId");
      
      if (categoryId) {
        const category = categories.find(c => c.id.toString() === categoryId);
        if (category) {
          setActiveCategory(category.name);
          setTempCategory(category.name);
        }
      }
    }
  }, [location.search, categories]);

  // Enum Mappings
  const JobTypeMapping = {
    "FullTime": 1,
    "PartTime": 2,
    "HourlyContract": 3,
    "FixedPrice": 4
  };

  const ExperienceMapping = {
    "NoExperience": 1,
    "Intermediate": 2,
    "Expert": 3
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const params = new URLSearchParams();
        params.append("page", currentPage);
        params.append("take", itemsPerPage);

        if (searchTerm) params.append("Keyword", searchTerm);
        
        if (activeCategory) {
          const category = categories.find(c => c.name === activeCategory);
          if (category) params.append("CategoryId", category.id);
        }

        if (activeCountry) {
          const country = countries.find(c => c.name === activeCountry);
          if (country) params.append("CountryId", country.id);
        }

        if (activeCity) {
          const city = cities.find(c =>
            c.name === activeCity &&
            (!activeCountry || (c.countryName || '').toLowerCase() === (activeCountry || '').toLowerCase())
          );
          if (city) params.append("CityId", city.id);
        }

        selectedJobTypes.forEach(type => {
          if (JobTypeMapping[type]) params.append("JobType", JobTypeMapping[type]);
        });

        selectedExperience.forEach(exp => {
          if (ExperienceMapping[exp]) params.append("Experience", ExperienceMapping[exp]);
        });

        params.append("minSalary", salaryRange.min);
        params.append("maxSalary", salaryRange.max);
        params.append("Sort", sort);

        if (activeEmployerId) params.append("EmployerId", activeEmployerId);

        const response = await fetch(`${BASE_URL}/Jobs?${params.toString()}`);
        if (response.ok) {
          const data = await response.json();
          console.log("Fetched jobs:", data);
          if (data && data.items) {
             setJobs(data.items);
             setTotalJobsCount(data.totalCount);
          } else if (Array.isArray(data)) {
            setJobs(data);
            setTotalJobsCount(data.length); // Fallback
          } else {
            setJobs([]);
            setTotalJobsCount(0);
          }
        } else {
          console.error("Failed to fetch jobs");
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();
  }, [currentPage, searchTerm, activeCategory, activeCountry, activeCity, activeEmployerId, selectedJobTypes, selectedExperience, salaryRange, sort, categories, countries, cities]);

  // Initial Data Fetch
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Categories?page=1&take=100`);
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
        } else {
          console.error("Failed to fetch categories");
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };

    const fetchCountries = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Countries`);
        if (response.ok) {
          const data = await response.json();
          setCountries(data);
        } else {
          console.error("Failed to fetch countries");
        }
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    const fetchCities = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Cities`);
        if (response.ok) {
          const data = await response.json();
          setCities(data);
        } else {
          console.error("Failed to fetch cities");
        }
      } catch (error) {
        console.error("Error fetching cities:", error);
      }
    };

    fetchCategories();
    fetchCountries();
    fetchCities();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchTerm(tempSearchTerm);
    setActiveCategory(categoryInput);
  };

  // Removed client-side filtering, using backend response directly
  const filteredJobs = jobs; 


  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, activeCategory, activeCountry, activeCity, selectedJobTypes, selectedExperience, salaryRange]);

  useEffect(() => {
    setTempCity("");
  }, [tempCountry]);

  const getFilteredCities = () => {
    // If modal is open, use tempCountry for filtering cities in the modal
    // But this function is used for modal's city list.
    // The main list rendering uses matchesCity which uses activeCity.
    
    // We need to return cities based on the context.
    // Since this function result 'filteredCities' is ONLY used in the Modal City Dropdown (lines 564),
    // we should use tempCountry here.
    
    if (!tempCountry) return cities;
    return cities.filter(city => city.countryName && city.countryName.toLowerCase() === tempCountry.toLowerCase());
  };

  const filteredCities = getFilteredCities();

  // Pagination logic
  // Backend returns paginated data, so currentJobs is just the jobs array
  const currentJobs = filteredJobs;
  const totalPages = Math.ceil(totalJobsCount / itemsPerPage);
  
  // For display "Showing X to Y of Z"
  const indexOfLastJob = currentPage * itemsPerPage;
  const indexOfFirstJob = indexOfLastJob - itemsPerPage;

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="main-page-wrapper">
      {/* =============================================
            Inner Banner
        ============================================== */}
      <div className="inner-banner-one position-relative">
        <div className="container-fluid" style={{ maxWidth: '1800px' }}>
          <div className="position-relative ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">Job Listing </h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20 mb-35 lg-mb-20">We delivered blazing fast & striking work solution</p>
              </div>
            </div>
            <div className="position-relative">
              <div className="row">
                <div className="col-xl-9 col-lg-8 m-auto">
                  <div className="job-search-one position-relative">
                    <form action="#">
                      <div className="row">
                        <div className="col-md-5">
                          <div className="input-box">
                            <div className="label">What are you looking for?</div>
                            <input 
                              type="text" 
                              className="form-control form-control-lg search-input" 
                              placeholder="What are you looking for?" 
                              value={tempSearchTerm}
                              onChange={(e) => setTempSearchTerm(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-box border-left position-relative">
                            <div className="label">Category</div>
                            <input
                              type="text"
                              className="form-control form-control-lg search-input"
                              placeholder="Type category..."
                              value={categoryInput}
                              onChange={(e) => {
                                setCategoryInput(e.target.value);
                                setIsCategoryDropdownOpen(true);
                              }}
                              onFocus={() => setIsCategoryDropdownOpen(true)}
                              onBlur={() => setTimeout(() => setIsCategoryDropdownOpen(false), 200)} // Delay to allow click
                            />
                            {isCategoryDropdownOpen && (
                              <ul 
                                className="style-none position-absolute w-100 bg-white border rounded-bottom shadow-sm"
                                style={{ 
                                  maxHeight: '200px', 
                                  overflowY: 'auto', 
                                  zIndex: 1000, 
                                  top: '100%', 
                                  left: 0 
                                }}
                              >
                                {categories
                                  .filter(c => c.name.toLowerCase().includes(categoryInput.toLowerCase()))
                                  .map((category) => (
                                    <li 
                                      key={category.id} 
                                      className="px-3 py-2 cursor-pointer hover-bg-light"
                                      style={{ cursor: 'pointer' }}
                                      onClick={() => {
                                        setCategoryInput(category.name);
                                        setIsCategoryDropdownOpen(false);
                                      }}
                                    >
                                      {category.name}
                                    </li>
                                  ))
                                }
                                {categories.filter(c => c.name.toLowerCase().includes(categoryInput.toLowerCase())).length === 0 && (
                                  <li className="px-3 py-2 text-muted">No categories found</li>
                                )}
                              </ul>
                            )}
                          </div>
                        </div>
                        <div className="col-md-3">
                          <button className="fw-500 text-uppercase h-100 tran3s search-btn" onClick={handleSearch}>Search</button>
                        </div>
                      </div>
                    </form>
                  </div>
                  {/* /.job-search-one */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>
      {/* /.inner-banner-one */}

      {/* =============================================
            Job Listing Three
        ============================================== */}
      <section className="job-listing-three bg-color pt-90 lg-pt-80 pb-160 xl-pb-150 lg-pb-80">
        <div className="container-fluid" style={{ maxWidth: '1800px' }}>
          <div className="row ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
            <div className="col-12">
              <div
                className="job-post-item-wrapper"
                style={{
                  background: 'linear-gradient(135deg, #064e3b 0%, #059669 40%, #10b981 100%)',
                  borderRadius: '18px',
                  padding: '24px 22px 26px',
                  boxShadow: '0 22px 55px rgba(16, 185, 129, 0.55)',
                  color: '#ecfdf5',
                }}
              >
                <div className="upper-filter d-flex justify-content-between align-items-start align-items-md-center mb-25">
                  <div className="d-md-flex justify-content-between align-items-center">
                    <button
                      type="button"
                      className="filter-btn fw-500 tran3s me-3"
                      data-bs-toggle="modal"
                      data-bs-target="#filterPopUp"
                      style={{
                        color: '#ecfdf5',
                        borderColor: 'rgba(209, 250, 229, 0.6)',
                        backgroundColor: 'rgba(16, 185, 129, 0.18)',
                      }}
                    >
                      <i className="bi bi-funnel"></i>
                      Filter
                    </button>
                    <div className="total-job-found md-mt-10" style={{ color: '#f9fafb' }}>
                      All{' '}
                      <span className="fw-500" style={{ color: '#ffffff' }}>
                        {totalJobsCount}
                      </span>{' '}
                      jobs found
                    </div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="short-filter d-flex align-items-center">
                      <div className="fw-500 me-2" style={{ color: '#ffffff' }}>
                        Short by:
                      </div>
                      <div
                        className={`nice-select ${isSortOpen ? 'open' : ''}`}
                        tabIndex="0"
                        onClick={() => setIsSortOpen(!isSortOpen)}
                        onBlur={() => setTimeout(() => setIsSortOpen(false), 200)}
                        style={{ color: '#f9fafb', borderColor: 'rgba(209, 250, 229, 0.4)', backgroundColor: 'rgba(6, 95, 70, 0.45)' }}
                      >
                        <span className="current">{sortOptions.find(o => o.value === sort)?.label}</span>
                        <ul className="list">
                          {sortOptions.map(option => (
                            <li
                              key={option.value}
                              className={`option ${sort === option.value ? 'selected focus' : ''}`}
                              onClick={() => setSort(option.value)}
                              style={{ color: '#022c22', backgroundColor: sort === option.value ? '#bbf7d0' : '#ecfdf5' }}
                            >
                              {option.label}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <button
                      className="style-changer-btn text-center rounded-circle tran3s ms-2 grid-btn active"
                      title="Active Grid"
                      style={{ color: '#ecfdf5', borderColor: 'rgba(209, 250, 229, 0.6)', backgroundColor: 'rgba(16, 185, 129, 0.18)' }}
                    >
                      <i className="bi bi-grid"></i>
                    </button>
                  </div>
                </div>
                {/* /.upper-filter */}

                <div className="accordion-box grid-style show">
                  <div className="row" style={{ rowGap: '28px' }}>
                    {currentJobs.length > 0 ? (
                      currentJobs.map((job) => (
                        <div
                          className="col-xl-3 col-lg-4 col-md-6 mb-25"
                          key={job.id}
                          style={{ marginBottom: '24px', paddingLeft: '12px', paddingRight: '12px' }}
                        >
                          <div
                            className="job-list-two position-relative"
                            style={{
                              borderRadius: '8px',
                              padding: '3px 6px',
                              background: 'linear-gradient(145deg, #f9fffb 0%, #e7f5ec 50%, #dff0e6 100%)',
                              border: '1px solid rgba(16, 185, 129, 0.2)',
                              boxShadow: '0 5px 15px rgba(15, 118, 110, 0.14)',
                              height: '365px',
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
                                <Link to={`/job-details-v1/${job.id}`} className="logo me-2">
                                  <img
                                    src={
                                      job.employerProfile
                                        ? `${EMPLOYER_IMAGE_BASE}${job.employerProfile}`
                                        : 'images/logo/media_22.png'
                                    }
                                    alt={job.employerName || 'Employer'}
                                    className="m-auto rounded-circle"
                                    style={{ width: '44px', height: '44px', objectFit: 'cover', borderRadius: '50%' }}
                                    onError={(e) => {
                                      e.currentTarget.src = 'images/logo/media_22.png';
                                    }}
                                  />
                                </Link>
                                {job.employerName && (
                                  <Link
                                    to={`/job-details-v1/${job.id}`}
                                    style={{
                                      marginTop: '3px',
                                      fontSize: '15px',
                                      fontWeight: 600,
                                      color: '#000000',
                                      textDecoration: 'none',
                                      maxWidth: '120px',
                                      whiteSpace: 'nowrap',
                                      overflow: 'hidden',
                                      textOverflow: 'ellipsis',
                                    }}
                                    onMouseEnter={(e) => (e.currentTarget.style.color = '#15803d')}
                                    onMouseLeave={(e) => (e.currentTarget.style.color = '#000000')}
                                  >
                                    {job.employerName}
                                  </Link>
                                )}
                              </div>
                              {job.endedAt && new Date(job.endedAt).getFullYear() > 2000 && (
                                (() => {
                                  const statusMap = { Active: '🟢 Active', EndingSoon: '⏳ Ending soon', LastDay: '⚠️ Last day', Expired: '❌ Expired', 1: '⏳ Ending soon', 2: '⚠️ Last day', 3: '❌ Expired', 4: '🟢 Active' };
                                  const statusLabel = statusMap[job.deadlineStatus] ?? (typeof job.deadlineStatus === 'string' ? job.deadlineStatus : '');
                                  const statusKey = typeof job.deadlineStatus === 'number' ? [null, 'EndingSoon', 'LastDay', 'Expired', 'Active'][job.deadlineStatus] : job.deadlineStatus;
                                  const statusColor = statusKey === 'Expired' ? '#b91c1c' : statusKey === 'EndingSoon' || statusKey === 'LastDay' ? '#d97706' : '#047857';
                                  return (
                                    <div style={{ textAlign: 'right' }}>
                                      <div style={{ fontSize: '18px', color: statusColor, fontWeight: 600, marginBottom: '2px' }}>
                                        {statusLabel}
                                      </div>
                                      <div style={{ fontSize: '12px', color: '#4b5563' }}>
                                        Deadline:{' '}
                                        <span style={{ color: '#047857', fontWeight: 600, fontSize: '11px' }}>
                                          {new Date(job.endedAt).toLocaleDateString()}
                                        </span>
                                      </div>
                                    </div>
                                  );
                                })()
                              )}
                            </div>
                            <div style={{ marginTop: '4px', marginBottom: '4px' }}>
                              <div style={{ marginBottom: '2px' }}>
                                <span style={{ fontSize: '16px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.03em', lineHeight: '24px' }}>
                                  Experience:
                                </span>{' '}
                                <span style={{ fontSize: '14px', fontWeight: 500, color: '#005500' }}>
                                  {job.expertise}
                                </span>
                              </div>
                              <div style={{ marginBottom: '2px' }}>
                                <span style={{ fontSize: '16px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                                  Job Type:
                                </span>{' '}
                                <span style={{ fontSize: '14px', fontWeight: 500, color: '#b91c1c' }}>
                                  {job.jobType}
                                </span>
                              </div>
                              {job.english && job.english !== '0' && (
                                <div>
                                  <span style={{ fontSize: '16px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                                    English:
                                  </span>{' '}
                                  <span style={{ fontSize: '14px', fontWeight: 500, color: '#047857' }}>
                                    {job.english}
                                  </span>
                                </div>
                              )}
                            </div>
                            <div className="mb-1" style={{ marginTop: '2px' }}>
                            <Link 
                                to={`/job-details-v1/${job.id}`} 
                                className="title fw-500 tran3s"
                                style={{
                                  fontSize: '25px',
                                  color: '#022c22',
                                  display: '-webkit-box',
                                  WebkitLineClamp: '2',
                                  WebkitBoxOrient: 'vertical',
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis'
                                }}
                                onMouseEnter={(e) => e.target.style.color = '#15803d'}
                                onMouseLeave={(e) => e.target.style.color = '#022c22'}
                              >
                                {job.name}
                              </Link>
                            </div>
                            <div className="job-salary" style={{ fontSize: '13px', color: '#065f46', fontFamily: 'Consolas' }}>
                              <span className="fw-600 text-dark" style={{ fontSize: '19px', color: '#047857' }}>
                                ${job.minSalary}-{job.maxSalary}
                              </span>{' '}
                              <span
                                style={{
                                  color: 'var(--bs-gray)',
                                  fontSize: '18px',
                                  flexWrap: 'nowrap',
                                  width: '64px',
                                  backgroundClip: 'unset',
                                  WebkitBackgroundClip: 'unset',
                                }}
                              >
                                / {job.range}
                              </span>
                            </div>
                            <div
                              className="d-flex align-items-center justify-content-between"
                              style={{
                                marginTop: '0px',
                                display: 'flex',
                                flexFlow: 'row',
                                justifyContent: 'flex-end',
                                alignItems: 'flex-start',
                                gap: '0px',
                                height: '0px',
                              }}
                            >
                              <div className="job-location" style={{ fontSize: '13px', color: '#065f46' }}>
                                <div
                                  style={{
                                    display: 'flex',
                                    gap: '16px',
                                    flexFlow: 'row',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                  }}
                                >
                                  <div>
                                    <span
                                      style={{
                                        display: 'block',
                                        fontSize: '12px',
                                        letterSpacing: '0.03em',
                                        textTransform: 'uppercase',
                                        color: 'var(--bs-dark)',
                                        verticalAlign: 'bottom',
                                        textAlign: 'right',
                                      }}
                                    >
                                      Country
                                    </span>
                                    <button
                                      type="button"
                                      className="border-0 bg-transparent p-0 text-start w-100"
                                      style={{
                                        display: 'block',
                                        fontWeight: 600,
                                        color: '#047857',
                                        fontSize: '12px',
                                        cursor: 'pointer',
                                        textDecoration: 'none',
                                      }}
                                      onClick={() => {
                                        setActiveCountry(job.country || '');
                                        setActiveCity('');
                                        setCurrentPage(1);
                                      }}
                                      onMouseEnter={(e) => {
                                        e.currentTarget.style.color = '#065f46';
                                        e.currentTarget.style.textDecoration = 'underline';
                                      }}
                                      onMouseLeave={(e) => {
                                        e.currentTarget.style.color = '#047857';
                                        e.currentTarget.style.textDecoration = 'none';
                                      }}
                                    >
                                      {job.country}
                                    </button>
                                  </div>
                                  <div>
                                    <span
                                      style={{
                                        display: 'block',
                                        fontSize: '12px',
                                        letterSpacing: '0.03em',
                                        textTransform: 'uppercase',
                                        color: 'var(--bs-dark)',
                                        verticalAlign: 'bottom',
                                        textAlign: 'right',
                                      }}
                                    >
                                      City
                                    </span>
                                    <button
                                      type="button"
                                      className="border-0 bg-transparent p-0 text-start w-100"
                                      style={{
                                        display: 'block',
                                        fontWeight: 600,
                                        color: '#047857',
                                        fontSize: '12px',
                                        cursor: 'pointer',
                                        textDecoration: 'none',
                                      }}
                                      onClick={() => {
                                        setActiveCountry(job.country || '');
                                        setActiveCity(job.city || '');
                                        setCurrentPage(1);
                                      }}
                                      onMouseEnter={(e) => {
                                        e.currentTarget.style.color = '#065f46';
                                        e.currentTarget.style.textDecoration = 'underline';
                                      }}
                                      onMouseLeave={(e) => {
                                        e.currentTarget.style.color = '#047857';
                                        e.currentTarget.style.textDecoration = 'none';
                                      }}
                                    >
                                      {job.city}
                                    </button>
                                  </div>
                                </div>
                              </div>
                              <Link
                                to={`/job-details-v1/${job.id}`}
                                className="apply-btn text-center tran3s"
                                style={{
                                  fontSize: '13px',
                                  padding: '6px 14px',
                                  minWidth: '80px',
                                  height: '41px',
                                  borderRadius: '999px',
                                  backgroundColor: '#10b981',
                                  border: '1px solid #059669',
                                  color: '#ecfdf5',
                                  boxShadow: '0 6px 14px rgba(16, 185, 129, 0.3)',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0,
                                }}
                              >
                                APPLY
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p style={{ color: '#f9fafb' }}>No jobs found.</p>
                    )}
                  </div>
                </div>
                {/* /.accordion-box */}

                <div className="pt-30 lg-pt-20 d-sm-flex align-items-center justify-content-between">
                  <p className="m0 order-sm-last text-center text-sm-start xs-pb-20" style={{ color: '#f9fafb' }}>
                    Showing{' '}
                    <span className="fw-500" style={{ color: '#ffffff' }}>
                      {totalJobsCount === 0 ? 0 : indexOfFirstJob + 1} to {Math.min(indexOfLastJob, totalJobsCount)}
                    </span>{' '}
                    of{' '}
                    <span className="fw-500" style={{ color: '#ffffff' }}>
                      {totalJobsCount}
                    </span>
                  </p>
                  {totalPages > 1 && (
                    <ul className="pagination-one d-flex align-items-center justify-content-center justify-content-sm-start style-none">
                      {currentPage > 1 && (
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handlePageChange(currentPage - 1);
                            }}
                            style={{ color: '#ecfdf5' }}
                          >
                            <i className="bi bi-chevron-left"></i>
                          </a>
                        </li>
                      )}
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                        <li key={number} className={currentPage === number ? "active" : ""}>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handlePageChange(number);
                            }}
                            style={{ color: '#ecfdf5' }}
                          >
                            {number}
                          </a>
                        </li>
                      ))}
                      {currentPage < totalPages && (
                        <li>
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handlePageChange(currentPage + 1);
                            }}
                            style={{ width: '35px', height: '35px', lineHeight: '35px', color: '#ecfdf5' }}
                          >
                            <i className="bi bi-chevron-right"></i>
                          </a>
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              </div>
              {/* /.job-post-item-wrapper */}
            </div>
            {/* /.col- */}
          </div>
        </div>
      </section>
      {/* ./job-listing-three */}

      {/* =====================================================
            Job Portal Intro
        ===================================================== */}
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
                  <li className="me-2"><a href="#" className="btn-three" data-bs-toggle="modal" data-bs-target="#loginModal">Find a Job</a></li>
                  <li className="ms-2"><a href="#" className="btn-four" data-bs-toggle="modal" data-bs-target="#loginModal">Post a job</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /.job-portal-intro */}

      <div className="modal popUpModal fade" id="filterPopUp" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-fullscreen modal-dialog-centered">
          <div className="container">
            <div className="filter-area-tab modal-content">
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
              <div className="position-relative">
                <div className="main-title fw-500 text-dark ps-4 pe-4 pt-15 pb-15 border-bottom">Filter By</div>
                <div className="pt-25 pb-30 ps-4 pe-4">
                  <div className="row">
                    <div className="col-lg-3 col-sm-6">
                      <div className="filter-block pb-50 lg-pb-20">
                        <div className="filter-title fw-500 text-dark">Keyword or Title</div>
                        <form action="#" className="input-box position-relative" onSubmit={(e) => { e.preventDefault(); }}>
                          <input 
                            type="text" 
                            placeholder="Search by Keywords" 
                            value={modalKeyword}
                            onChange={(e) => setModalKeyword(e.target.value)}
                          />
                          <button type="button"><i className="bi bi-search"></i></button>
                        </form>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                      <div className="filter-block pb-50 lg-pb-20">
                        <div className="filter-title fw-500 text-dark">Category</div>
                        <div 
                          className={`nice-select ${isModalCategoryOpen ? 'open' : ''}`} 
                          tabIndex="0" 
                          onClick={() => setIsModalCategoryOpen(!isModalCategoryOpen)}
                          onBlur={() => setTimeout(() => setIsModalCategoryOpen(false), 200)}
                        >
                          <span className="current">{tempCategory || "Select Category"}</span>
                          <ul 
                              className="list" 
                              style={{ maxHeight: '200px', overflowY: 'auto', width: '100%' }}
                              onScroll={(e) => {
                                const bottom = e.target.scrollHeight - e.target.scrollTop <= e.target.clientHeight + 50;
                                if (bottom && modalVisibleCount < categories.length) {
                                  setModalVisibleCount(prev => prev + 10);
                                }
                                e.stopPropagation();
                              }}
                            >
                              {categories.slice(0, modalVisibleCount).map((cat) => (
                              <li 
                                key={cat.id} 
                                className={`option ${tempCategory === cat.name ? 'selected focus' : ''}`}
                                onClick={() => setTempCategory(cat.name)}
                              >
                                {cat.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                      <div className="filter-block pb-50 lg-pb-20">
                        <div className="filter-title fw-500 text-dark">Country</div>
                        <div 
                          className={`nice-select ${isModalCountryOpen ? 'open' : ''}`} 
                          tabIndex="0" 
                          onClick={() => setIsModalCountryOpen(!isModalCountryOpen)}
                          onBlur={() => setTimeout(() => setIsModalCountryOpen(false), 200)}
                        >
                          <span className="current">{tempCountry || "Select Country"}</span>
                          <ul 
                            className="list" 
                            style={{ maxHeight: '200px', overflowY: 'auto', width: '100%' }}
                            onScroll={(e) => {
                              const bottom = e.target.scrollHeight - e.target.scrollTop <= e.target.clientHeight + 50;
                              if (bottom && modalCountryVisibleCount < countries.length) {
                                setModalCountryVisibleCount(prev => prev + 10);
                              }
                              e.stopPropagation();
                            }}
                          >
                            {countries.slice(0, modalCountryVisibleCount).map((country) => (
                              <li 
                                key={country.id} 
                                className={`option ${tempCountry === country.name ? 'selected focus' : ''}`}
                                onClick={() => setTempCountry(country.name)}
                              >
                                {country.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                      <div className="filter-block pb-50 lg-pb-20">
                        <div className="filter-title fw-500 text-dark">City</div>
                        <div 
                          className={`nice-select ${isModalCityOpen ? 'open' : ''}`} 
                          tabIndex="0" 
                          onClick={() => setIsModalCityOpen(!isModalCityOpen)}
                          onBlur={() => setTimeout(() => setIsModalCityOpen(false), 200)}
                        >
                          <span className="current">{tempCity || "Select City"}</span>
                          <ul 
                            className="list" 
                            style={{ maxHeight: '200px', overflowY: 'auto', width: '100%' }}
                            onScroll={(e) => {
                              const bottom = e.target.scrollHeight - e.target.scrollTop <= e.target.clientHeight + 50;
                              if (bottom && modalCityVisibleCount < filteredCities.length) {
                                setModalCityVisibleCount(prev => prev + 10);
                              }
                              e.stopPropagation();
                            }}
                          >
                            {filteredCities.slice(0, modalCityVisibleCount).map((city) => (
                              <li 
                                key={city.id} 
                                className={`option ${tempCity === city.name ? 'selected focus' : ''}`}
                                onClick={() => setTempCity(city.name)}
                              >
                                {city.name}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-lg-4 col-sm-6">
                      <div className="filter-block d-xl-flex pb-25">
                        <div className="filter-title fw-500 text-dark mt-1">Job Type : </div>
                        <div className="main-body ps-xl-4 flex-fill">
                          <ul className="style-none filter-input">
                          <li>
                            <input 
                              type="checkbox" 
                              name="JobType" 
                              value="FullTime" 
                              checked={tempJobTypes.includes("FullTime")} 
                              onChange={handleJobTypeChange} 
                            />
                            <label>Full Time</label>
                          </li>
                          <li>
                            <input 
                              type="checkbox" 
                              name="JobType" 
                              value="PartTime" 
                              checked={tempJobTypes.includes("PartTime")} 
                              onChange={handleJobTypeChange} 
                            />
                            <label>Part Time</label>
                          </li>
                          <li>
                            <input 
                              type="checkbox" 
                              name="JobType" 
                              value="HourlyContract" 
                              checked={tempJobTypes.includes("HourlyContract")} 
                              onChange={handleJobTypeChange} 
                            />
                            <label>Hourly Contract</label>
                          </li>
                          <li>
                            <input 
                              type="checkbox" 
                              name="JobType" 
                              value="FixedPrice" 
                              checked={tempJobTypes.includes("FixedPrice")} 
                              onChange={handleJobTypeChange} 
                            />
                            <label>Fixed Price</label>
                          </li>
                        </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4 col-sm-6">
                      <div className="filter-block d-xl-flex pb-25">
                        <div className="filter-title fw-500 text-dark mt-1">Experience Level :</div>
                        <div className="main-body ps-xl-4 flex-fill">
                          <ul className="style-none filter-input">
                          <li>
                            <input 
                              type="checkbox" 
                              name="Experience" 
                              value="NoExperience" 
                              checked={tempExperience.includes("NoExperience")} 
                              onChange={handleExperienceChange} 
                            />
                            <label>No Experience</label>
                          </li>
                          <li>
                            <input 
                              type="checkbox" 
                              name="Experience" 
                              value="Intermediate" 
                              checked={tempExperience.includes("Intermediate")} 
                              onChange={handleExperienceChange} 
                            />
                            <label>Intermediate</label>
                          </li>
                          <li>
                            <input 
                              type="checkbox" 
                              name="Experience" 
                              value="Expert" 
                              checked={tempExperience.includes("Expert")} 
                              onChange={handleExperienceChange} 
                            />
                            <label>Expert</label>
                          </li>
                        </ul>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-4">
                      <div className="filter-block d-xl-flex pb-25">
                        <div className="filter-title fw-500 text-dark mt-1">Salary Range :</div>
                        <div className="main-body ps-xl-4 flex-fill">
                          <div className="salary-slider">
                            <div className="price-input d-flex align-items-center pt-5">
                              <div className="field d-flex align-items-center">
                                <input type="number" className="input-min" value={tempSalaryRange.min} readOnly />
                              </div>
                              <div className="pe-1 ps-1">-</div>
                              <div className="field d-flex align-items-center">
                                <input type="number" className="input-max" value={tempSalaryRange.max} readOnly />
                              </div>
                              <div className="currency ps-1">USD</div>
                            </div>
                            <div className="slider">
                              <div className="progress" style={{ left: `${(tempSalaryRange.min / maxPrice) * 100}%`, right: `${100 - (tempSalaryRange.max / maxPrice) * 100}%` }}></div>
                            </div>
                            <div className="range-input mb-10">
                              <input type="range" className="range-min" min="0" max={maxPrice} value={tempSalaryRange.min} step="100" onChange={handleSalaryChange} />
                              <input type="range" className="range-max" min="0" max={maxPrice} value={tempSalaryRange.max} step="100" onChange={handleSalaryChange} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row mt-30 md-mt-10">
                    <div className="col-12 d-flex flex-wrap justify-content-center gap-3">
                      <button onClick={handleApplyFilter} className="btn-ten fw-500 text-white text-center tran3s px-4" data-bs-dismiss="modal">Apply Filter</button>
                      <button type="button" onClick={handleResetFilters} className="btn-ten fw-500 text-white text-center tran3s px-4">Reset filters</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobGridV3;
