import React from 'react';
import { Link } from 'react-router-dom';

const CompanyDetails = () => {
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
                  <h2 className="text-white">Company Details</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">Find company details here</p>
              </div>
            </div>
          </div>
        </div>
        <img src="images/lazy.svg" data-src="images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="images/lazy.svg" data-src="images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
      </div>
      {/* /.inner-banner-one */}

      {/* =============================================
            Company Details
        ============================================== */}
      <section className="company-details pt-110 lg-pt-80 pb-160 xl-pb-150 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xxl-3 col-xl-4 order-xl-last">
              <div className="job-company-info ms-xl-5 ms-xxl-0 lg-mb-50">
                <img src="images/lazy.svg" data-src="images/logo/media_37.png" alt="" className="lazy-img m-auto logo" />
                <div className="text-md text-dark text-center mt-15 mb-20 lg-mb-10">Adobe Inc.</div>
                <div className="text-center"><a href="#" className="website-btn-two tran3s" target="_blank" rel="noreferrer">Visit our website</a></div>

                <div className="border-top mt-35 lg-mt-20 pt-25">
                  <ul className="job-meta-data row style-none">
                    <li className="col-12">
                      <span>Location: </span>
                      <div>Spain, Barcelona </div>
                    </li>
                    <li className="col-12">
                      <span>Size:</span>
                      <div>7000-8000, Worldwide</div>
                    </li>
                    <li className="col-12">
                      <span>Email: </span>
                      <div><a href="#">company@inquery.com</a></div>
                    </li>
                    <li className="col-12">
                      <span>Founded: </span>
                      <div>13 Jan, 1997</div>
                    </li>
                    <li className="col-12">
                      <span>Phone:</span>
                      <div><a href="#">(990) 234 112 779,</a> <a href="#">+770 723801870</a></div>
                    </li>
                    <li className="col-12">
                      <span>Category: </span>
                      <div>Technology, Product,  Agency</div>
                    </li>
                    <li className="col-12">
                      <span>Social: </span>
                      <div>
                        <a href="#" className="me-3"><i className="bi bi-facebook"></i></a>
                        <a href="#" className="me-3"><i className="bi bi-instagram"></i></a>
                        <a href="#" className="me-3"><i className="bi bi-twitter"></i></a>
                        <a href="#"><i className="bi bi-linkedin"></i></a>
                      </div>
                    </li>
                  </ul>

                  <a href="#" className="btn-ten fw-500 text-white w-100 text-center tran3s mt-25">Send Message</a>
                </div>
              </div>
              {/* /.job-company-info */}
            </div>
            <div className="col-xxl-9 col-xl-8 order-xl-first">
              <div className="details-post-data me-xxl-5 pe-xxl-4">
                <h3>Overview</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Mauris vitae ultricies leo integer malesuada nunc vel risus commodo. Vulputate odio ut enim blandit. Nibh ipsum consequat nisl vel pretium lectus quam.</p>
                <p> Nulla at volutpat diam ut. Lobortis feugiat vivamus at augue eget arcu. Urna condimentum mattis pellentesque id nibh tortor id aliquet. Dignissim cras tincidunt lobortis feugiat. Est sit amet facilisis magna etiam tempor. Eu augue ut lectus arcu bibendum at varius vel pharetra. Vel facilisis volutpat est velit egestas dui id. Ut pharetra sit amet aliquam. Elit at imperdiet dui accumsan sit amet nulla facilisi morbi. Tellus in metus vulputate eu scelerisque felis imperdiet proin. Magna fringilla urna porttitor rhoncus. Et odio pellentesque diam volutpat. Congue eu consequat ac felis donec et odio pellentesque diam. Accumsan in nisl nisi scelerisque eu ultrices vitae auctor eu. </p>
                <p>Felis eget velit aliquet sagittis id. Massa placerat duis ultricies lacus sed turpis tincidunt id. Vel eros donec ac odio tempor orci dapibus ultrices. Ipsum consequat nisl vel pretium lectus quam. Dignissim sodales ut eu sem. </p>
                <h3>Intro</h3>
                <div className="video-post d-flex align-items-center justify-content-center mb-50">
                  <a className="fancybox rounded-circle video-icon tran3s text-center" data-fancybox="" href="https://www.youtube.com/embed/aXFSJTjVjw0">
                    <i className="bi bi-play-fill"></i>
                  </a>
                </div>
                <div className="position-relative">
                  <h3>Company Reviews</h3>

                  <div className="company-review-slider">
                    <div className="item">
                      <div className="feedback-block-four">
                        <div className="d-flex align-items-center">
                          <ul className="style-none d-flex rating">
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                          </ul>
                          <div className="review-score"><span className="fw-500 text-dark">4.7</span> out of 5</div>
                        </div>
                        <blockquote>It's a well created theme without much overhead. The created was very responsive and helpful.</blockquote>
                        <div className="d-flex align-items-center">
                          <img src="images/assets/img_14.jpg" alt="" className="author-img rounded-circle" />
                          <div className="ms-3">
                            <div className="name fw-500 text-dark">Zubayer Al Hasan</div>
                            <span className="opacity-50">Dhaka</span>
                          </div>
                        </div>
                      </div>
                      {/* /.feedback-block-four */}
                    </div>
                    <div className="item">
                      <div className="feedback-block-four">
                        <div className="d-flex align-items-center">
                          <ul className="style-none d-flex rating">
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                          </ul>
                          <div className="review-score"><span className="fw-500 text-dark">4.7</span> out of 5</div>
                        </div>
                        <blockquote>Very impressed with the jobi template. The designs/layouts are modern and professional with quaintly..</blockquote>
                        <div className="d-flex align-items-center">
                          <img src="images/assets/img_15.jpg" alt="" className="author-img rounded-circle" />
                          <div className="ms-3">
                            <div className="name fw-500 text-dark">Rashed Ka</div>
                            <span className="opacity-50">Italy</span>
                          </div>
                        </div>
                      </div>
                      {/* /.feedback-block-four */}
                    </div>
                    <div className="item">
                      <div className="feedback-block-four">
                        <div className="d-flex align-items-center">
                          <ul className="style-none d-flex rating">
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                            <li><a href="#" tabIndex="0"><i className="bi bi-star-fill"></i></a></li>
                          </ul>
                          <div className="review-score"><span className="fw-500 text-dark">4.7</span> out of 5</div>
                        </div>
                        <blockquote>Very impressed with the jobi template. The designs/layouts are modern and professional with quaintly..</blockquote>
                        <div className="d-flex align-items-center">
                          <img src="images/assets/img_22.jpg" alt="" className="author-img rounded-circle" />
                          <div className="ms-3">
                            <div className="name fw-500 text-dark">Martin Jonas</div>
                            <span className="opacity-50">USA</span>
                          </div>
                        </div>
                      </div>
                      {/* /.feedback-block-four */}
                    </div>
                  </div>
                </div>

                <div className="share-option mt-60">
                  <ul className="style-none d-flex align-items-center">
                    <li className="fw-500 me-2">Share: </li>
                    <li><a href="#"><i className="bi bi-facebook"></i></a></li>
                    <li><a href="#"><i className="bi bi-instagram"></i></a></li>
                    <li><a href="#"><i className="bi bi-twitter"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ./company-details */}

      {/* =====================================================
            Company Open Position
        ===================================================== */}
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
                <a href="#" className="btn-six">Explore More</a>
              </div>
            </div>
          </div>
          <div className="mt-50">
            <div className="job-list-one style-two position-relative mb-20">
              <div className="row justify-content-between align-items-center">
                <div className="col-xxl-3 col-lg-4">
                  <div className="job-title d-flex align-items-center">
                    <Link to="/job-details-v1" className="logo"><img src="images/lazy.svg" data-src="images/logo/media_22.png" alt="" className="lazy-img m-auto" /></Link>
                    <Link to="/job-details-v1" className="title fw-500 tran3s">Developer & expert in java c++</Link>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6 ms-auto">
                  <Link to="/job-details-v1" className="job-duration fw-500">Fulltime</Link>
                  <div className="job-date">18 Jul 2018 by <Link to="/job-details-v1">slack</Link></div>
                </div>
                <div className="col-xxl-2 col-lg-3 col-md-4 col-sm-6 ms-auto xs-mt-10">
                  <div className="job-location">
                    <Link to="/job-details-v1">Spain, Bercelona</Link>
                  </div>
                  <div className="job-category">
                    <Link to="/job-details-v1">Developer,</Link>
                    <Link to="/job-details-v1">Coder</Link>
                  </div>
                </div>
                <div className="col-lg-2 col-md-4">
                  <div className="btn-group d-flex align-items-center justify-content-md-end sm-mt-20">
                    <Link to="/job-details-v1" className="save-btn text-center rounded-circle tran3s me-3" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                    <Link to="/job-details-v1" className="apply-btn text-center tran3s">APPLY</Link>
                  </div>
                </div>
              </div>
            </div>
            {/* /.job-list-one */}
            <div className="job-list-one style-two position-relative mb-20">
              <div className="row justify-content-between align-items-center">
                <div className="col-xxl-3 col-lg-4">
                  <div className="job-title d-flex align-items-center">
                    <Link to="/job-details-v1" className="logo"><img src="images/lazy.svg" data-src="images/logo/media_23.png" alt="" className="lazy-img m-auto" /></Link>
                    <Link to="/job-details-v1" className="title fw-500 tran3s">Animator & Expert in maya 3D </Link>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6 ms-auto">
                  <Link to="/job-details-v1" className="job-duration fw-500 part-time">Part time</Link>
                  <div className="job-date">18 Jul 2018 by <Link to="/job-details-v1">google</Link></div>
                </div>
                <div className="col-xxl-2 col-lg-3 col-md-4 col-sm-6 ms-auto xs-mt-10">
                  <div className="job-location">
                    <Link to="/job-details-v1">USA,New York</Link>
                  </div>
                  <div className="job-category">
                    <Link to="/job-details-v1">Finance,</Link>
                    <Link to="/job-details-v1">Accounting</Link>
                  </div>
                </div>
                <div className="col-lg-2 col-md-4">
                  <div className="btn-group d-flex align-items-center justify-content-md-end sm-mt-20">
                    <Link to="/job-details-v1" className="save-btn text-center rounded-circle tran3s me-3" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                    <Link to="/job-details-v1" className="apply-btn text-center tran3s">APPLY</Link>
                  </div>
                </div>
              </div>
            </div>
            {/* /.job-list-one */}
            <div className="job-list-one style-two position-relative mb-20">
              <div className="row justify-content-between align-items-center">
                <div className="col-xxl-3 col-lg-4">
                  <div className="job-title d-flex align-items-center">
                    <Link to="/job-details-v1" className="logo"><img src="images/lazy.svg" data-src="images/logo/media_24.png" alt="" className="lazy-img m-auto" /></Link>
                    <Link to="/job-details-v1" className="title fw-500 tran3s">Marketing Specialist in SEO & SMM</Link>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6 ms-auto">
                  <Link to="/job-details-v1" className="job-duration fw-500 part-time">Part time</Link>
                  <div className="job-date">18 Jul 2018 by <Link to="/job-details-v1">pinterest</Link></div>
                </div>
                <div className="col-xxl-2 col-lg-3 col-md-4 col-sm-6 ms-auto xs-mt-10">
                  <div className="job-location">
                    <Link to="/job-details-v1">USA,Alaska</Link>
                  </div>
                  <div className="job-category">
                    <Link to="/job-details-v1">Design,</Link>
                    <Link to="/job-details-v1">Artist</Link>
                  </div>
                </div>
                <div className="col-lg-2 col-md-4">
                  <div className="btn-group d-flex align-items-center justify-content-md-end sm-mt-20">
                    <Link to="/job-details-v1" className="save-btn text-center rounded-circle tran3s me-3" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                    <Link to="/job-details-v1" className="apply-btn text-center tran3s">APPLY</Link>
                  </div>
                </div>
              </div>
            </div>
            {/* /.job-list-one */}
            <div className="job-list-one style-two position-relative mb-20">
              <div className="row justify-content-between align-items-center">
                <div className="col-xxl-3 col-lg-4">
                  <div className="job-title d-flex align-items-center">
                    <Link to="/job-details-v1" className="logo"><img src="images/lazy.svg" data-src="images/logo/media_25.png" alt="" className="lazy-img m-auto" /></Link>
                    <Link to="/job-details-v1" className="title fw-500 tran3s">Developer & Expert in java c++.</Link>
                  </div>
                </div>
                <div className="col-lg-3 col-md-4 col-sm-6 ms-auto">
                  <Link to="/job-details-v1" className="job-duration fw-500">Fulltime</Link>
                  <div className="job-date">18 Jul 2018 by <Link to="/job-details-v1">instagram</Link></div>
                </div>
                <div className="col-xxl-2 col-lg-3 col-md-4 col-sm-6 ms-auto xs-mt-10">
                  <div className="job-location">
                    <Link to="/job-details-v1">USA,California</Link>
                  </div>
                  <div className="job-category">
                    <Link to="/job-details-v1">Application,</Link>
                    <Link to="/job-details-v1">Dev</Link>
                  </div>
                </div>
                <div className="col-lg-2 col-md-4">
                  <div className="btn-group d-flex align-items-center justify-content-md-end sm-mt-20">
                    <Link to="/job-details-v1" className="save-btn text-center rounded-circle tran3s me-3" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                    <Link to="/job-details-v1" className="apply-btn text-center tran3s">APPLY</Link>
                  </div>
                </div>
              </div>
            </div>
            {/* /.job-list-one */}
          </div>
        </div>
      </section>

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

export default CompanyDetails;
