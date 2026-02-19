import React, { useEffect, useState } from 'react';
import { Link, useAsyncError, useLocation } from 'react-router-dom';
import axios from "axios"




const JobListV1 = () => {





  const location = useLocation();

  useEffect(() => {
    if (location?.state && location.state.scrollTop && typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);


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
                            <select className="nice-select lg">
                              <option value="1">UI Designer</option>
                              <option value="2">Content creator</option>
                              <option value="3">Web Developer</option>
                              <option value="4">SEO Guru</option>
                              <option value="5">Digital marketer</option>
                            </select>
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
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>
      {/* /.inner-banner-one */}

      {/* =============================================
            Job Listing Three
        ============================================== */}
      <section className="job-listing-three pt-110 lg-pt-80 pb-160 xl-pb-150 lg-pb-80">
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
                <div className="light-bg border-20 ps-4 pe-4 pt-25 pb-30 mt-20">
                  <div className="filter-block bottom-line pb-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseLocation" role="button" aria-expanded="false">Location</a>
                    <div className="collapse show" id="collapseLocation">
                      <div className="main-body">
                        <select className="nice-select bg-white">
                          <option value="0">Washington DC</option>
                          <option value="1">California, CA</option>
                          <option value="2">New York</option>
                          <option value="3">Miami</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  {/* /.filter-block */}
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseJobType" role="button" aria-expanded="false">Job Type</a>
                    <div className="collapse show" id="collapseJobType">
                      <div className="main-body">
                        <ul className="style-none filter-input">
                          <li>
                            <input type="checkbox" name="JobType" value="01" />
                            <label>Fixed-Price <span>7</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="JobType" value="02" />
                            <label>Fulltime <span>3</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="JobType" value="03" />
                            <label>Part-time (20hr/week) <span>0</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="JobType" value="04" />
                            <label>Freelance <span>4</span></label>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* /.filter-block */}
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseExp" role="button" aria-expanded="false">Experience</a>
                    <div className="collapse show" id="collapseExp">
                      <div className="main-body">
                        <ul className="style-none filter-input">
                          <li>
                            <input type="checkbox" name="Experience" value="01" />
                            <label>Fresher <span>5</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="02" />
                            <label>Intermediate <span>3</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="03" />
                            <label>No-Experience <span>1</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="04" />
                            <label>Internship <span>12</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="05" />
                            <label>Expert <span>17</span></label>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* /.filter-block */}
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseSalary" role="button" aria-expanded="false">Salary</a>
                    <div className="collapse show" id="collapseSalary">
                      <div className="main-body">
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
                        <ul className="style-none d-flex flex-wrap justify-content-between radio-filter mb-5">
                          <li>
                            <input type="radio" name="jobDuration" value="01" />
                            <label>Weekly</label>
                          </li>
                          <li>
                            <input type="radio" name="jobDuration" value="02" />
                            <label>Monthly</label>
                          </li>
                          <li>
                            <input type="radio" name="jobDuration" value="03" />
                            <label>Hourly</label>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* /.filter-block */}
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark collapsed" data-bs-toggle="collapse" href="#collapseCategory" role="button" aria-expanded="false">Category</a>
                    <div className="collapse" id="collapseCategory">
                      <div className="main-body">
                        <ul className="style-none filter-input">
                          <li>
                            <input type="checkbox" name="Experience" value="01" />
                            <label>Web Design <span>15</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="02" />
                            <label>Design & Creative <span>8</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="03" />
                            <label>It & Development <span>7</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="04" />
                            <label>Web & Mobile Dev <span>5</span></label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="05" />
                            <label>Writing <span>4</span></label>
                          </li>
                          <li className="hide">
                            <input type="checkbox" name="Experience" value="06" />
                            <label>Sales & Marketing <span>25</span></label>
                          </li>
                          <li className="hide">
                            <input type="checkbox" name="Experience" value="07" />
                            <label>Music & Audio <span>1</span></label>
                          </li>
                        </ul>
                        <div className="more-btn"><i className="bi bi-plus"></i> Show More</div>
                      </div>
                    </div>
                  </div>
                  {/* /.filter-block */}
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark collapsed" data-bs-toggle="collapse" href="#collapseTag" role="button" aria-expanded="false">Tags</a>
                    <div className="collapse" id="collapseTag">
                      <div className="main-body">
                        <ul className="style-none d-flex flex-wrap justify-space-between radio-filter mb-5">
                          <li>
                            <input type="checkbox" name="tags" value="01" />
                            <label>Web Design</label>
                          </li>
                          <li>
                            <input type="checkbox" name="tags" value="02" />
                            <label>Squarespace</label>
                          </li>
                          <li>
                            <input type="checkbox" name="tags" value="03" />
                            <label>Layout Design</label>
                          </li>
                          <li>
                            <input type="checkbox" name="tags" value="05" />
                            <label>Web Development</label>
                          </li>
                          <li>
                            <input type="checkbox" name="tags" value="04" />
                            <label>React</label>
                          </li>
                          <li>
                            <input type="checkbox" name="tags" value="06" />
                            <label>Full Stack</label>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* /.filter-block */}

                  <a href="#" className="btn-ten fw-500 text-white w-100 text-center tran3s mt-30">Apply Filter</a>
                </div>
              </div>
              {/* /.filter-area-tab */}
            </div>

            <div className="col-xl-9 col-lg-8">
              <div className="job-post-item-wrapper ms-xxl-5 ms-xl-3">
                <div className="upper-filter d-flex justify-content-between align-items-center mb-20">
                  <div className="total-job-found">All <span className="text-dark">7,096</span> jobs found</div>
                  <div className="d-flex align-items-center">
                    <div className="short-filter d-flex align-items-center">
                      <div className="text-dark fw-500 me-2">Short:</div>
                      <select className="nice-select">
                        <option value="0">Latest</option>
                        <option value="1">Category</option>
                        <option value="2">Job Type</option>
                      </select>
                    </div>
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 list-btn active" title="Active List"><i className="bi bi-list"></i></button>
                    <Link to="/job-grid-v3" className="style-changer-btn text-center rounded-circle tran3s ms-2 grid-btn" title="Active Grid"><i className="bi bi-grid"></i></Link>
                  </div>
                </div>
                {/* /.upper-filter */}
                <div className="accordion-box list-style show">
                  {/* Job Items - using a few static ones for structure */}
                  <div className="job-list-one style-two position-relative border-style mb-20">
                    <div className="row justify-content-between align-items-center">
                      <div className="col-md-5">
                        <div className="job-title d-flex align-items-center">
                          <Link to="/job-details-v1" className="logo"><img src="images/logo/media_22.png" alt="" className="m-auto" /></Link>
                          <div className="split-box1">
                            <Link to="/job-details-v1" className="job-duration fw-500">Fulltime</Link>
                            <Link to="/job-details-v1" className="title fw-500 tran3s">Animator & 3D Artist.</Link>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4 col-sm-6">
                        <div className="job-location">
                          <Link to="/job-details-v1">Spain, Bercelona</Link>
                        </div>
                        <div className="job-salary"><span className="fw-500 text-dark">$30-$50</span> / hour . Intermediate</div>
                      </div>
                      <div className="col-md-3 col-sm-6">
                        <div className="btn-group d-flex align-items-center justify-content-sm-end xs-mt-20">
                          <Link to="/job-details-v1" className="save-btn text-center rounded-circle tran3s me-3" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                          <Link to="/job-details-v1" className="apply-btn text-center tran3s">APPLY</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /.job-list-one */}
                  <div className="job-list-one style-two position-relative border-style mb-20">
                    <div className="row justify-content-between align-items-center">
                      <div className="col-md-5">
                        <div className="job-title d-flex align-items-center">
                          <Link to="/job-details-v1" className="logo"><img src="images/logo/media_23.png" alt="" className="m-auto" /></Link>
                          <div className="split-box1">
                            <Link to="/job-details-v1" className="job-duration fw-500">Fulltime</Link>
                            <Link to="/job-details-v1" className="title fw-500 tran3s">Marketing Specialist.</Link>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-4 col-sm-6">
                        <div className="job-location">
                          <Link to="/job-details-v1">US, New York</Link>
                        </div>
                        <div className="job-salary"><span className="fw-500 text-dark">$22k-$30k</span> / year . Expert</div>
                      </div>
                      <div className="col-md-3 col-sm-6">
                        <div className="btn-group d-flex align-items-center justify-content-sm-end xs-mt-20">
                          <Link to="/job-details-v1" className="save-btn text-center rounded-circle tran3s me-3" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                          <Link to="/job-details-v1" className="apply-btn text-center tran3s">APPLY</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /.job-list-one */}
                  {/* Add more job list items as needed */}
                </div>

                <div className="pt-30 lg-pt-20 d-sm-flex align-items-center justify-content-between">
                  <p className="m0 order-sm-last text-center text-sm-start xs-pb-20">Showing <span className="text-dark fw-500">1 to 20</span> of <span className="text-dark fw-500">7,096</span></p>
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
                  <li className="me-2"><Link to="/job-list-v1" className="btn-three">Looking for job?</Link></li>
                  <li className="ms-2"><Link to="/signup" className="btn-four">Post a job</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /.job-portal-intro */}
    </div>
  );
};

export default JobListV1;
