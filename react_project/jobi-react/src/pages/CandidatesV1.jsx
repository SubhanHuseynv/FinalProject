import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const CandidatesV1 = () => {
  return (
    <Layout>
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
                </div>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/lazy.svg" data-src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="/images/lazy.svg" data-src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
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
                <div className="light-bg border-20 ps-4 pe-4 pt-25 pb-30 mt-20">
                  <div className="filter-block bottom-line pb-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseSemploye" role="button" aria-expanded="false">Name or Keyword</a>
                    <div className="collapse show" id="collapseSemploye">
                      <div className="main-body">
                        <form action="#" className="input-box position-relative">
                          <input type="text" placeholder="Name or keyword" />
                          <button><i className="bi bi-search"></i></button>
                        </form>
                      </div>
                    </div>
                  </div>
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseCategory" role="button" aria-expanded="false">Category</a>
                    <div className="collapse show" id="collapseCategory">
                      <div className="main-body">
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
                  </div>
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseLocation" role="button" aria-expanded="false">Location</a>
                    <div className="collapse show" id="collapseLocation">
                      <div className="main-body">
                        <select className="nice-select bg-white">
                          <option value="0">All Location</option>
                          <option value="1">California, CA</option>
                          <option value="2">New York</option>
                          <option value="3">Miami</option>
                        </select>
                        <div className="loccation-range-select mt-5">
                          <div className="d-flex align-items-center">
                            <span>Radius: &nbsp;</span>
                            <div id="rangeValue">50</div>
                            <span>&nbsp;miles</span>
                          </div>
                          <input type="range" id="locationRange" defaultValue="50" max="100" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark collapsed" data-bs-toggle="collapse" href="#collapseExp" role="button" aria-expanded="false">Expert Level</a>
                    <div className="collapse" id="collapseExp">
                      <div className="main-body">
                        <ul className="style-none filter-input">
                          <li>
                            <input type="checkbox" name="Experience" value="02" />
                            <label>Intermediate</label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="03" />
                            <label>No-Experience</label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="04" />
                            <label>Internship</label>
                          </li>
                          <li>
                            <input type="checkbox" name="Experience" value="05" />
                            <label>Expert</label>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <a href="#" className="btn-ten fw-500 text-white w-100 text-center tran3s mt-30">Apply Filter</a>
                </div>
              </div>
            </div>

            <div className="col-xl-9 col-lg-8">
              <div className="ms-xxl-5 ms-xl-3">
                <div className="upper-filter d-flex justify-content-between align-items-center mb-20">
                  <div className="total-job-found">All <span className="text-dark fw-500">1,270</span> candidates found</div>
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
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 grid-btn" title="Active Grid"><i className="bi bi-grid"></i></button>
                  </div>
                </div>

                <div className="accordion-box grid-style show">
                  <div className="row">
                    <div className="col-xxl-4 col-sm-6 d-flex">
                      <div className="candidate-profile-card favourite text-center grid-layout mb-25">
                        <a href="#" className="save-btn tran3s"><i className="bi bi-heart"></i></a>
                        <div className="cadidate-avatar online position-relative d-block m-auto"><Link to="/candidate-profile-v1" className="rounded-circle"><img src="/images/lazy.svg" data-src="/images/candidates/img_01.jpg" alt="" className="lazy-img rounded-circle" /></Link></div>
                        <h4 className="candidate-name mt-15 mb-0"><Link to="/candidate-profile-v1" className="tran3s">Julia Ark</Link></h4>
                        <div className="candidate-post">Graphic Designer</div>
                        <ul className="cadidate-skills style-none d-flex flex-wrap align-items-center justify-content-center justify-content-md-between pt-30 sm-pt-20 pb-10">
                          <li>Design</li>
                          <li>UI</li>
                          <li>Digital</li>
                          <li className="more">2+</li>
                        </ul>
                        <div className="row gx-1">
                          <div className="col-md-6">
                            <div className="candidate-info mt-10">
                              <span>Salary</span>
                              <div>$30k-$50k/yr</div>
                            </div>
                          </div>
                          <div className="col-md-6">
                            <div className="candidate-info mt-10">
                              <span>Location</span>
                              <div>California, US</div>
                            </div>
                          </div>
                        </div>
                        <div className="row gx-2 pt-25 sm-pt-10">
                          <div className="col-md-6">
                            <Link to="/candidate-profile-v1" className="profile-btn tran3s w-100 mt-5">View Profile</Link>
                          </div>
                          <div className="col-md-6">
                            <Link to="/candidate-profile-v1" className="msg-btn tran3s w-100 mt-5">Message</Link>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-xxl-4 col-sm-6 d-flex">
                        <div className="candidate-profile-card text-center grid-layout mb-25">
                            <a href="#" className="save-btn tran3s"><i className="bi bi-heart"></i></a>
                            <div className="cadidate-avatar position-relative d-block m-auto"><Link to="/candidate-profile-v1" className="rounded-circle"><img src="/images/lazy.svg" data-src="/images/candidates/img_02.jpg" alt="" className="lazy-img rounded-circle" /></Link></div>
                            <h4 className="candidate-name mt-15 mb-0"><Link to="/candidate-profile-v1" className="tran3s">Juan Marko</Link></h4>
                            <div className="candidate-post">Javascript Developer</div>
                            <ul className="cadidate-skills style-none d-flex flex-wrap align-items-center justify-content-center justify-content-md-between pt-30 sm-pt-20 pb-10">
                                <li>Java</li>
                                <li>Developer</li>
                                <li>code</li>
                                <li className="more">1+</li>
                            </ul>
                            <div className="row gx-1">
                                <div className="col-md-6">
                                    <div className="candidate-info mt-10">
                                        <span>Salary</span>
                                        <div>$3k-$4k/mo</div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="candidate-info mt-10">
                                        <span>Location</span>
                                        <div>London, UK</div>
                                    </div>
                                </div>
                            </div>
                            <div className="row gx-2 pt-25 sm-pt-10">
                                <div className="col-md-6">
                                    <Link to="/candidate-profile-v1" className="profile-btn tran3s w-100 mt-5">View Profile</Link>
                                </div>
                                <div className="col-md-6">
                                    <Link to="/candidate-profile-v1" className="msg-btn tran3s w-100 mt-5">Message</Link>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xxl-4 col-sm-6 d-flex">
                        <div className="candidate-profile-card favourite text-center grid-layout mb-25">
                            <a href="#" className="save-btn tran3s"><i className="bi bi-heart"></i></a>
                            <div className="cadidate-avatar position-relative d-block m-auto"><Link to="/candidate-profile-v1" className="rounded-circle"><img src="/images/lazy.svg" data-src="/images/candidates/img_03.jpg" alt="" className="lazy-img rounded-circle" /></Link></div>
                            <h4 className="candidate-name mt-15 mb-0"><Link to="/candidate-profile-v1" className="tran3s">Rashed ka</Link></h4>
                            <div className="candidate-post">UI/UX Designer</div>
                            <ul className="cadidate-skills style-none d-flex flex-wrap align-items-center justify-content-center justify-content-md-between pt-30 sm-pt-20 pb-10">
                                <li>Design</li>
                                <li>UI</li>
                                <li>Brand & Product</li>
                            </ul>
                            <div className="row gx-1">
                                <div className="col-md-6">
                                    <div className="candidate-info mt-10">
                                        <span>Salary</span>
                                        <div>$300-$400/wk</div>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="candidate-info mt-10">
                                        <span>Location</span>
                                        <div>Dubai, UAE</div>
                                    </div>
                                </div>
                            </div>
                            <div className="row gx-2 pt-25 sm-pt-10">
                                <div className="col-md-6">
                                    <Link to="/candidate-profile-v1" className="profile-btn tran3s w-100 mt-5">View Profile</Link>
                                </div>
                                <div className="col-md-6">
                                    <Link to="/candidate-profile-v1" className="msg-btn tran3s w-100 mt-5">Message</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                  </div>
                </div>

                <div className="pt-20 d-sm-flex align-items-center justify-content-between">
                  <p className="m0 order-sm-last text-center text-sm-start xs-pb-20">Showing <span className="text-dark fw-500">1 to 20</span> of <span className="text-dark fw-500">1,270</span></p>
                  <div className="d-flex justify-content-center">
                    <ul className="pagination-two d-flex align-items-center style-none">
                      <li className="active"><a href="#">1</a></li>
                      <li><a href="#">2</a></li>
                      <li><a href="#">3</a></li>
                      <li><a href="#"><i className="bi bi-chevron-right"></i></a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
    </Layout>
  );
};

export default CandidatesV1;
