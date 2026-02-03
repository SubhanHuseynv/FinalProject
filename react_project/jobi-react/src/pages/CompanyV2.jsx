import React from 'react';
import { Link } from 'react-router-dom';

const CompanyV2 = () => {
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
                  <h2 className="text-white">Company</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">Find your desire company and get your dream job</p>
              </div>
            </div>
          </div>
        </div>
        <img src="images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>
      {/* /.inner-banner-one */}

      {/* =============================================
            Comany Profile
        ============================================== */}
      <section className="company-profiles pt-110 lg-pt-80 pb-160 xl-pb-150 lg-pb-80">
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
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseSemploye" role="button" aria-expanded="false">Search Company</a>
                    <div className="collapse show" id="collapseSemploye">
                      <div className="main-body">
                        <form action="#" className="input-box position-relative">
                          <input type="text" placeholder="Company Name" />
                          <button><i className="bi bi-search"></i></button>
                        </form>
                      </div>
                    </div>
                  </div>
                  {/* /.filter-block */}
                  <div className="filter-block bottom-line pb-25 mt-25">
                    <a className="filter-title fw-500 text-dark" data-bs-toggle="collapse" href="#collapseCstatus" role="button" aria-expanded="false">Company Status</a>
                    <div className="collapse show" id="collapseCstatus">
                      <div className="main-body">
                        <ul className="style-none filter-input">
                          <li>
                            <input type="checkbox" name="CompanyStatus" value="01" />
                            <label>New</label>
                          </li>
                          <li>
                            <input type="checkbox" name="CompanyStatus" value="02" />
                            <label>Top Rated</label>
                          </li>
                          <li>
                            <input type="checkbox" name="CompanyStatus" value="03" />
                            <label>Older</label>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  {/* /.filter-block */}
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
                          <input type="range" id="locationRange" value="50" max="100" onChange={() => { }} />
                        </div>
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
                    <a className="filter-title fw-500 text-dark collapsed" data-bs-toggle="collapse" href="#collapseTeam" role="button" aria-expanded="false">Team Size</a>
                    <div className="collapse" id="collapseTeam">
                      <div className="main-body">
                        <ul className="style-none filter-input">
                          <li>
                            <input type="checkbox" name="Team" value="01" />
                            <label>12+ Team Size</label>
                          </li>
                          <li>
                            <input type="checkbox" name="Team" value="02" />
                            <label>7+ Team Size</label>
                          </li>
                          <li>
                            <input type="checkbox" name="Team" value="03" />
                            <label>10+ Team Size</label>
                          </li>
                          <li>
                            <input type="checkbox" name="Team" value="04" />
                            <label>15+ Team Size</label>
                          </li>
                          <li>
                            <input type="checkbox" name="Team" value="05" />
                            <label>5+ Team Size</label>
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
              <div className="ms-xxl-5 ms-xl-3">
                <div className="upper-filter d-flex justify-content-between align-items-center mb-20">
                  <div className="total-job-found">All <span className="text-dark fw-500">320</span> company found</div>
                  <div className="d-flex align-items-center">
                    <div className="short-filter d-flex align-items-center">
                      <div className="text-dark fw-500 me-2">Short:</div>
                      <select className="nice-select">
                        <option value="0">Latest</option>
                        <option value="1">Category</option>
                        <option value="2">Job Type</option>
                      </select>
                    </div>
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 list-btn" title="Active List"><i className="bi bi-list"></i></button>
                    <button className="style-changer-btn text-center rounded-circle tran3s ms-2 grid-btn active" title="Active Grid"><i className="bi bi-grid"></i></button>
                  </div>
                </div>
                {/* /.upper-filter */}

                <div className="accordion-box grid-style">
                  <div className="row">
                    {/* Items repeated for brevity, you can map them in real app */}
                    <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6 d-flex">
                      <div className="company-grid-layout favourite mb-30">
                        <Link to="/company-details" className="company-logo me-auto ms-auto rounded-circle"><img src="images/logo/media_29.png" alt="" className="rounded-circle" /></Link>
                        <h5 className="text-center"><Link to="/company-details" className="company-name tran3s">Payoneer</Link></h5>
                        <p className="text-center mb-auto">New York, New York; Seattle, Washington...</p>
                        <div className="bottom-line d-flex">
                          <Link to="/company-details">3 Vacancy</Link>
                          <Link to="/company-details"><i className="bi bi-bookmark-dash"></i> Save</Link>
                        </div>
                      </div>
                    </div>
                    {/* ... other items ... */}
                     <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6 d-flex">
                        <div className="company-grid-layout mb-30">
                            <Link to="/company-details" className="company-logo me-auto ms-auto rounded-circle"><img src="images/logo/media_30.png" alt="" className="rounded-circle"/></Link>
                            <h5 className="text-center"><Link to="/company-details" className="company-name tran3s">Medium</Link></h5>
                            <p className="text-center mb-auto">New York, New York; Seattle, Washington...</p>
                            <div className="bottom-line d-flex">
                                <Link to="/company-details">5 Vacancy</Link>
                                <Link to="/company-details"><i className="bi bi-bookmark-dash"></i> Save</Link>
                            </div>
                        </div>
                    </div>
                     <div className="col-xl-4 col-lg-6 col-md-4 col-sm-6 d-flex">
                        <div className="company-grid-layout mb-30">
                            <Link to="/company-details" className="company-logo me-auto ms-auto rounded-circle"><img src="images/logo/media_31.png" alt="" className="rounded-circle"/></Link>
                            <h5 className="text-center"><Link to="/company-details" className="company-name tran3s">Linkedin</Link></h5>
                            <p className="text-center mb-auto">New York, New York; Seattle, Washington...</p>
                            <div className="bottom-line d-flex">
                                <Link to="/company-details">9 Vacancy</Link>
                                <Link to="/company-details"><i className="bi bi-bookmark-dash"></i> Save</Link>
                            </div>
                        </div>
                    </div>
                    {/* Add more static items as needed or map */}
                  </div>
                </div>
                {/* /.accordion-box */}

                <div className="pt-50 lg-pt-20 d-sm-flex align-items-center justify-content-between">
                  <p className="m0 order-sm-last text-center text-sm-start xs-pb-20">Showing <span className="text-dark fw-500">1 to 20</span> of <span className="text-dark fw-500">320</span></p>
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
            </div>
            {/* /.col- */}
          </div>
        </div>
      </section>
      {/* ./company-profiles */}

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

export default CompanyV2;
