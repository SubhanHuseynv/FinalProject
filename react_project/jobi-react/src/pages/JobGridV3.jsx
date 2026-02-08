import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';


const BASE_URL = "http://localhost:5183";

const JobGridV3 = () => {


  const [Profil, setProfil] = useState("avatar2.png");
  const [JobType, setJobType] = useState("");
  const [Name, setName] = useState("");
  const [minSalary, setminSalary] = useState(200);
  const [maxSalary, setmaxSalary] = useState(200);
  const [SalaryRange, setSalaryRange] = useState("");
  const [City, setCity] = useState("");
  const [Country, setCountry] = useState("");
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");


  const location = useLocation();
  useEffect(() => {
    if (location?.state) {
      if (location.state.scrollTop && typeof window !== 'undefined') {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
      if (location.state.searchTerm) {
        setSearchTerm(location.state.searchTerm);
      }
    }
  }, [location]);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Jobs?page=1&take=20`);
        if (response.ok) {
          const data = await response.json();
          setJobs(data);
        } else {
          console.error("Failed to fetch jobs");
        }
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    const term = searchTerm.toLowerCase();
    return (
      job.name.toLowerCase().includes(term) ||
      (job.expertise && job.expertise.toLowerCase().includes(term))
    );
  });

  
  
  return (
    <div className="main-page-wrapper">
      {/* =============================================
            Inner Banner
        ============================================== */}
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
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
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="input-box border-left">
                            <div className="label">Category</div>
                            <select className="nice-select lg">
                              <option value="1">Web Design</option>
                              <option value="2">Design & Creative</option>
                              <option value="3">It & Development</option>
                              <option value="4">Web & Mobile Dev</option>
                              <option value="5">Writing</option>
                              <option value="6">Sales & Marketing</option>
                              <option value="7">Music & Audio</option>
                            </select>
                          </div>
                        </div>
                        <div className="col-md-3">
                          <button className="fw-500 text-uppercase h-100 tran3s search-btn">Search</button>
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
        <img src="images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>
      {/* /.inner-banner-one */}

      {/* =============================================
            Job Listing Three
        ============================================== */}
      <section className="job-listing-three bg-color pt-90 lg-pt-80 pb-160 xl-pb-150 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="job-post-item-wrapper">
                <div className="upper-filter d-flex justify-content-between align-items-start align-items-md-center mb-25">
                  <div className="d-md-flex justify-content-between align-items-center">
                    <button type="button" className="filter-btn fw-500 tran3s me-3" data-bs-toggle="modal" data-bs-target="#filterPopUp">
                      <i className="bi bi-funnel"></i>
                      Filter
                    </button>
                    <div className="total-job-found md-mt-10">All <span className="text-dark fw-500">{filteredJobs.length}</span> jobs found</div>
                  </div>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="short-filter d-flex align-items-center">
                      <div className="text-dark fw-500 me-2">Short:</div>
                      <select className="nice-select">
                        <option value="0">Latest</option>
                        <option value="1">Category</option>
                        <option value="2">Job Type</option>
                      </select>
                    </div>
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 grid-btn active" title="Active Grid"><i className="bi bi-grid"></i></button>
                  </div>
                </div>
                {/* /.upper-filter */}

                <div className="accordion-box grid-style show">
                  <div className="row">
                    {filteredJobs.length > 0 ? (
                      filteredJobs.map((job) => (
                        <div className="col-lg-4 mb-30" key={job.id}>
                          <div className="job-list-two position-relative">
                            <Link to="/job-details-v1" className="logo"><img src="images/logo/media_22.png" alt="" className="m-auto" /></Link>
                            <div><Link to="/job-details-v1" className="job-duration fw-500">{job.expertise}</Link></div>
                            <div><Link to="/job-details-v1" className="title fw-500 tran3s">{job.name}</Link></div>
                            <div className="job-salary"><span className="fw-500 text-dark">${job.minSalary}-${job.maxSalary}</span> / {job.range}</div>
                            <div className="d-flex align-items-center justify-content-between mt-auto">
                              <div className="job-location"><Link to="/job-details-v1">{job.country}, {job.city}</Link></div>
                              <Link to="/job-details-v1" className="apply-btn text-center tran3s">APPLY</Link>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p>No jobs found.</p>
                    )}
                  </div>
                </div>
                {/* /.accordion-box */}

                <div className="pt-30 lg-pt-20 d-sm-flex align-items-center justify-content-between">
                  <p className="m0 order-sm-last text-center text-sm-start xs-pb-20">Showing <span className="text-dark fw-500">1 to {filteredJobs.length}</span> of <span className="text-dark fw-500">{filteredJobs.length}</span></p>
                  <ul className="pagination-one d-flex align-items-center justify-content-center justify-content-sm-start style-none">
                    <li className="active"><a href="#">1</a></li>
                    <li><a href="#">2</a></li>
                    <li><a href="#">3</a></li>
                    <li><a href="#">4</a></li>
                    <li>....</li>
                    <li className="ms-2"><a href="#" className="d-flex align-items-center">Last <img src="images/icon/icon_50.svg" alt="" className="ms-2" /></a></li>
                  </ul>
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
                        <form action="#" className="input-box position-relative">
                          <input type="text" placeholder="Search by Keywords" />
                          <button><i className="bi bi-search"></i></button>
                        </form>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                      <div className="filter-block pb-50 lg-pb-20">
                        <div className="filter-title fw-500 text-dark">Category</div>
                        <select className="nice-select">
                          <option value="0">Web Design</option>
                          <option value="1">Design & Creative </option>
                          <option value="2">It & Development</option>
                          <option value="3">Web & Mobile Dev</option>
                          <option value="4">Writing</option>
                          <option value="5">Sales & Marketing</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                      <div className="filter-block pb-50 lg-pb-20">
                        <div className="filter-title fw-500 text-dark">Location</div>
                        <select className="nice-select">
                          <option value="0">Washington DC</option>
                          <option value="1">California, CA</option>
                          <option value="2">New York</option>
                          <option value="3">Miami</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-3 col-sm-6">
                      <div className="filter-block pb-50 lg-pb-20">
                        <div className="filter-title fw-500 text-dark">English Fluency</div>
                        <select className="nice-select" defaultValue="2">
                          <option value="0">Basic</option>
                          <option value="1">Conversational</option>
                          <option value="2">Fluent</option>
                          <option value="3">Native/Bilingual</option>
                        </select>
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
                              <input type="checkbox" name="JobType" value="01" />
                              <label>Fulltime</label>
                            </li>
                            <li>
                              <input type="checkbox" name="JobType" value="02" />
                              <label>Hourly-Contract </label>
                            </li>
                            <li>
                              <input type="checkbox" name="JobType" value="03" />
                              <label>Part-time (20hr/week)</label>
                            </li>
                            <li>
                              <input type="checkbox" name="JobType" value="04" />
                              <label>Fixed-Price</label>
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
                              <input type="checkbox" name="Experience" value="01" />
                              <label>Beginner (1-3 yrs) </label>
                            </li>
                            <li>
                              <input type="checkbox" name="Experience" value="02" />
                              <label>Intermediate (1-5 yrs) </label>
                            </li>
                            <li>
                              <input type="checkbox" name="Experience" value="03" />
                              <label>Expert (1-10 yrs)</label>
                            </li>
                            <li>
                              <input type="checkbox" name="Experience" value="04" />
                              <label>Internship</label>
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
                                <input type="number" className="input-min" value="0" readOnly />
                              </div>
                              <div className="pe-1 ps-1">-</div>
                              <div className="field d-flex align-items-center">
                                <input type="number" className="input-max" value="300" readOnly />
                              </div>
                              <div className="currency ps-1">USD</div>
                            </div>
                            <div className="slider">
                              <div className="progress"></div>
                            </div>
                            <div className="range-input mb-10">
                              <input type="range" className="range-min" min="0" max="950" value="0" step="10" onChange={() => { }} />
                              <input type="range" className="range-max" min="0" max="1000" value="300" step="10" onChange={() => { }} />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-xl-2 m-auto">
                      <a href="#" className="btn-ten fw-500 text-white w-100 text-center tran3s mt-30 md-mt-10">Apply Filter</a>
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
