import React from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <>
      {/* Inner Banner */}
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">About us</h2>
                </div>
                <ul className="style-none d-flex justify-content-center page-pagination mt-15">
                  <li><Link to="/">Home</Link></li>
                  <li><i className="bi bi-chevron-right"></i></li>
                  <li>About</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
      </div> 
      {/* /.inner-banner-one */}

      {/* Text Feature Three */}
      <section className="text-feature-three position-relative pt-100 lg-pt-80 md-pt-50">
        <div className="container">
          <div className="row">
            <div className="col-xxl-11 m-auto">
              <div className="row">
                <div className="col-lg-5">
                  <div className="title-one mt-30 md-mb-40">
                    <h2 className="fw-500">We’ve been helping customer globally.</h2>
                  </div>
                </div>
                <div className="col-lg-6 ms-auto">
                  <div className="wow fadeInRight">
                    <div className="accordion accordion-style-one color-two ps-xxl-5 ms-xxl-4" id="accordionOne">
                      <div className="accordion-item">
                        <div className="accordion-header" id="headingOne">
                          <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="false" aria-controls="collapseOne">
                            Who we are?
                          </button>
                        </div>
                        <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionOne">
                          <div className="accordion-body">
                            <p>Our founders Dustin Moskovitz and Justin lorem Rosenstein met while leading Engineering teams at Facebook quesi. Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <div className="accordion-header" id="headingTwo">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            What’s our goal
                          </button>
                        </div>
                        <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionOne">
                          <div className="accordion-body">
                            <p>Our founders Dustin Moskovitz and Justin lorem Rosenstein met while leading Engineering teams at Facebook quesi. Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item">
                        <div className="accordion-header" id="headingThree">
                          <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            Our vision
                          </button>
                        </div>
                        <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionOne">
                          <div className="accordion-body">
                            <p>Our founders Dustin Moskovitz and Justin lorem Rosenstein met while leading Engineering teams at Facebook quesi. Lorem ipsum dolor sit, amet consectetur adipisicing elit.</p>
                          </div>
                        </div>
                      </div>
                    </div> 
                    {/* /.accordion-style-one */}
                  </div>
                </div>
              </div>

              <div className="video-post d-flex align-items-center justify-content-center mt-100 lg-mt-50 mb-50 lg-mb-30">
                <a className="fancybox rounded-circle video-icon tran3s text-center" data-fancybox="" href="https://www.youtube.com/embed/aXFSJTjVjw0">
                  <i className="bi bi-play"></i>
                </a>
              </div>
              <div className="border-bottom pb-50 lg-pb-10">
                <div className="row">
                  <div className="col-sm-4">
                    <div className="counter-block-one mt-25 text-center wow fadeInUp">
                      <h2 className="main-count fw-500"><span className="counter">7</span>million</h2>
                      <p>Completed Jobs</p>
                    </div> 
                    {/* /.counter-block-one */}
                  </div>
                  <div className="col-sm-4">
                    <div className="counter-block-one mt-25 text-center wow fadeInUp" data-wow-delay="0.2s">
                      <h2 className="main-count fw-500"><span className="counter">30</span>k+</h2>
                      <p>Worldwide Client</p>
                    </div> 
                    {/* /.counter-block-one */}
                  </div>
                  <div className="col-sm-4">
                    <div className="counter-block-one mt-25 text-center wow fadeInUp" data-wow-delay="0.35s">
                      <h2 className="main-count fw-500"><span className="counter">13</span>billion</h2>
                      <p>Dollar Payout</p>
                    </div> 
                    {/* /.counter-block-one */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /.text-feature-three */}

      {/* Text Feature One */}
      <section className="text-feature-one position-relative pt-180 xl-pt-150 lg-pt-100 md-pt-80 pb-180 xl-pb-150">
        <div className="container">
          <div className="row">
            <div className="col-lg-5 order-lg-last">
              <div className="ps-xxl-4 wow fadeInRight">
                <div className="title-one">
                  <h2>Get over 50.000+ talented experts in jobi.</h2>
                </div>
                <p className="mt-40 md-mt-20 mb-40 md-mb-20">A full hybrid workforce management tools are yours to use, as well as access to our top 1% of talent. </p>
                <ul className="list-style-one style-none">
                  <li>Seamless searching</li>
                  <li>Get top 3% experts for your project</li>
                  <li>Protected payments system</li>
                </ul>
                <Link to="/signup" className="btn-one lg mt-50 md-mt-30">Post a Job</Link>
              </div>
            </div>
            <div className="col-lg-7 col-md-11 m-auto order-lg-first">
              <div className="img-data position-relative pe-xl-5 me-xl-5 md-mt-50">
                <div className="row">
                  <div className="col-md-6 col-sm-8 col-10">
                    <img src="/images/assets/img_02.jpg" alt="" className="lazy-img img01" />
                  </div>
                </div>
                <div className="row">
                  <div className="col-md-4 col-5">
                    <img src="/images/assets/img_03.jpg" alt="" className="lazy-img img02 mt-35" />
                  </div>
                  <div className="col-md-6 col-7">
                    <img src="/images/assets/img_04.jpg" alt="" className="lazy-img img01 mt-35" />
                  </div>
                </div>
                <img src="/images/assets/screen_01.png" alt="" className="lazy-img shapes screen01 wow fadeInRight" />
                <img src="/images/assets/screen_02.png" alt="" className="lazy-img shapes screen02 wow fadeInUp" />
                <img src="/images/assets/screen_03.png" alt="" className="lazy-img shapes screen03 wow fadeInUp" />
                <img src="/images/shape/shape_06.svg" alt="" className="lazy-img shapes shape_01" />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /.text-feature-one */}

      {/* How It Works */}
      <section className="how-it-works position-relative bg-color pt-110 lg-pt-80 pb-110 lg-pb-70">
        <div className="container">
          <div className="title-one text-center mb-65 lg-mb-40">
            <h2 className="text-white">How it’s <span className="position-relative">work? <img src="/images/shape/shape_07.svg" alt="" className="lazy-img shapes shape" /></span></h2>
          </div>

          <div className="row justify-content-center">
            <div className="col-xxl-3 col-lg-4 col-md-6">
              <div className="card-style-two text-center mt-25 wow fadeInUp">
                <div className="icon rounded-circle d-flex align-items-center justify-content-center m-auto"><img src="/images/icon/icon_08.svg" alt="" className="lazy-img" /></div>
                <div className="title fw-500 text-white">Create Account</div>
                <p>It’s very easy to open an account and start your journey.</p>
              </div>
              {/* /.card-style-two */}
            </div>
            <div className="col-xxl-3 col-lg-4 col-md-6 m-auto">
              <div className="card-style-two text-center position-relative arrow mt-25 wow fadeInUp" data-wow-delay="0.1s">
                <div className="icon rounded-circle d-flex align-items-center justify-content-center m-auto"><img src="/images/icon/icon_09.svg" alt="" className="lazy-img" /></div>
                <div className="title fw-500 text-white">Complete your profile</div>
                <p>Complete your profile with all the info to get attention of client.</p>
              </div>
              {/* /.card-style-two */}
            </div>
            <div className="col-xxl-3 col-lg-4 col-md-6">
              <div className="card-style-two text-center mt-25 wow fadeInUp" data-wow-delay="0.19s">
                <div className="icon rounded-circle d-flex align-items-center justify-content-center m-auto"><img src="/images/icon/icon_10.svg" alt="" className="lazy-img" /></div>
                <div className="title fw-500 text-white">Apply job or hire</div>
                <p>Apply & get your preferable jobs with all the requirements and get it.</p>
              </div>
              {/* /.card-style-two */}
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_08.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="/images/shape/shape_09.svg" alt="" className="lazy-img shapes shape_02" />
      </section>
      {/* /.how-it-works */}
    </>
  );
};

export default AboutUs;
