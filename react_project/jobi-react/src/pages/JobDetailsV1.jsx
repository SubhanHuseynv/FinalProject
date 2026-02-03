import React from 'react';
import { Link } from 'react-router-dom';

const JobDetailsV1 = () => {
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
                  <h2 className="text-white">Job Details</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">Here will be your company job details & requirements</p>
              </div>
            </div>
          </div>
        </div>
        <img src="images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>
      {/* /.inner-banner-one */}

      {/* =============================================
            Job Details
        ============================================== */}
      <section className="job-details pt-100 lg-pt-80 pb-130 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xxl-9 col-xl-8">
              <div className="details-post-data me-xxl-5 pe-xxl-4">
                <div className="post-date">18 Jul 2022 by <a href="#" className="fw-500 text-dark">Adobe</a></div>
                <h3 className="post-title">Senior Product & Brand Design</h3>
                <ul className="share-buttons d-flex flex-wrap style-none">
                  <li><a href="#" className="d-flex align-items-center justify-content-center">
                    <i className="bi bi-facebook"></i>
                    <span>Facebook</span>
                  </a></li>
                  <li><a href="#" className="d-flex align-items-center justify-content-center">
                    <i className="bi bi-twitter"></i>
                    <span>Twitter</span>
                  </a></li>
                  <li><a href="#" className="d-flex align-items-center justify-content-center">
                    <i className="bi bi-link-45deg"></i>
                    <span>Copy</span>
                  </a></li>
                </ul>

                <div className="post-block border-style mt-50 lg-mt-30">
                  <div className="d-flex align-items-center">
                    <div className="block-numb text-center fw-500 text-white rounded-circle me-2">1</div>
                    <h4 className="block-title">Overview</h4>
                  </div>
                  <p>When team members told us they needed more flexibility around where and how they worked, we acted, creating two options to accommodate two different styles of work. One non-negotiable principle along the way? We had to retain our deep culture of collaboration, both among ourselves and with our clients. Introducing Work From Near and Work From Anywhere at WillowTree. <a href="#">Learn more here</a>. Please indicate which location(s) you're interested.</p>
                </div>
                <div className="post-block border-style mt-30">
                  <div className="d-flex align-items-center">
                    <div className="block-numb text-center fw-500 text-white rounded-circle me-2">2</div>
                    <h4 className="block-title">Job Description</h4>
                  </div>
                  <p>As a <a href="#">Product Designer</a> at WillowTree, you’ll give form to ideas by being the voice and owner of product decisions. You’ll drive the design direction, and then make it happen!</p>
                  <p>We understand our responsibility to create a diverse, equitable, and inclusive place within the tech industry, while pushing to make our industry more representative. </p>
                </div>
                <div className="post-block border-style mt-40 lg-mt-30">
                  <div className="d-flex align-items-center">
                    <div className="block-numb text-center fw-500 text-white rounded-circle me-2">3</div>
                    <h4 className="block-title">Responsibilities</h4>
                  </div>
                  <ul className="list-type-one style-none mb-15">
                    <li>Collaborate daily with a multidisciplinary team of Software Engineers, Researchers, Strategists, and Project Managers.</li>
                    <li>Co-lead ideation sessions, workshops, demos, and presentations with clients on-site</li>
                    <li>Push for and create inclusive, accessible design for all</li>
                    <li>Maintain quality of the design process and ensure that when designs are translated into code they accurately reflect the design specifications.</li>
                    <li>Sketch, wireframe, build IA, motion design, and run usability tests</li>
                    <li>Design pixel perfect responsive UI’s and understand that adopting common interface pattern is better for UX than reinventing the wheel</li>
                    <li>Ensure content strategy and design are perfectly in-sync</li>
                    <li>Give and receive design critique to help constantly refine and push our work</li>
                  </ul>
                </div>
                <div className="post-block border-style mt-40 lg-mt-30">
                  <div className="d-flex align-items-center">
                    <div className="block-numb text-center fw-500 text-white rounded-circle me-2">4</div>
                    <h4 className="block-title">Required Skills:</h4>
                  </div>
                  <ul className="list-type-two style-none mb-15">
                    <li>You’ve been designing digital products for 2+ years.</li>
                    <li>A portfolio that exemplifies strong visual design and a focus on defining the user experience.</li>
                    <li>You’ve proudly shipped and launched several products.</li>
                    <li>You have some past experience working in an agile environment – Think two-week sprints.</li>
                    <li>Experience effectively presenting and communicating your design decisions to clients and team members</li>
                    <li>Up-to-date knowledge of design software like Figma, Sketch etc.</li>
                  </ul>
                </div>
                <div className="post-block border-style mt-40 lg-mt-30">
                  <div className="d-flex align-items-center">
                    <div className="block-numb text-center fw-500 text-white rounded-circle me-2">5</div>
                    <h4 className="block-title">Benefits:</h4>
                  </div>
                  <ul className="list-type-two style-none mb-15">
                    <li>We are a remote-first company.</li>
                    <li>100% company-paid health insurance premiums for you & your dependents</li>
                    <li>Vacation stipend</li>
                    <li>Unlimited paid vacation and paid company holidays</li>
                    <li>Monthly wellness/gym stipend</li>
                  </ul>
                </div>
              </div>
              {/* /.details-post-data */}
            </div>

            <div className="col-xxl-3 col-xl-4">
              <div className="job-company-info ms-xl-5 ms-xxl-0 lg-mt-50">
                <img src="images/logo/media_37.png" alt="" className="m-auto logo" />
                <div className="text-md text-dark text-center mt-15 mb-20">Adobe Inc.</div>
                <a href="#" className="website-btn tran3s">Visit website</a>

                <div className="border-top mt-40 pt-40">
                  <ul className="job-meta-data row style-none">
                    <li className="col-xl-7 col-md-4 col-sm-6">
                      <span>Salary</span>
                      <div>50k-60k/year</div>
                    </li>
                    <li className="col-xl-5 col-md-4 col-sm-6">
                      <span>Expertise</span>
                      <div>Intermediate</div>
                    </li>
                    <li className="col-xl-7 col-md-4 col-sm-6">
                      <span>Location</span>
                      <div>Spain, Barcelona</div>
                    </li>
                    <li className="col-xl-5 col-md-4 col-sm-6">
                      <span>Job Type</span>
                      <div>Fulltime</div>
                    </li>
                    <li className="col-xl-7 col-md-4 col-sm-6">
                      <span>Date</span>
                      <div>12 jun, 2022  </div>
                    </li>
                    <li className="col-xl-5 col-md-4 col-sm-6">
                      <span>Experience</span>
                      <div>2 Years</div>
                    </li>
                  </ul>

                  <div className="job-tags d-flex flex-wrap pt-15">
                    <a href="#">Design</a>
                    <a href="#">Product Design</a>
                    <a href="#">Brands</a>
                    <a href="#">Application</a>
                    <a href="#">UI/UX</a>
                  </div>
                  <a href="#" className="btn-one w-100 mt-25">Apply Now</a>
                </div>
              </div>
              {/* /.job-company-info */}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
            Related Job Slider
        ===================================================== */}
      <section className="related-job-section pt-90 lg-pt-70 pb-120 lg-pb-70">
        <div className="container">
          <div className="position-relative">
            <div className="title-three text-center text-md-start mb-55 lg-mb-40">
              <h2 className="main-font">Related Jobs</h2>
            </div>

            <div className="related-job-slider">
              <div className="item">
                <div className="job-list-two style-two position-relative">
                  <Link to="/job-details-v2" className="logo"><img src="images/logo/media_22.png" alt="" className="m-auto" /></Link>
                  <Link to="/job-details-v2" className="save-btn text-center rounded-circle tran3s" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                  <div><Link to="/job-details-v2" className="job-duration fw-500">Fulltime</Link></div>
                  <div><Link to="/job-details-v2" className="title fw-500 tran3s">Lead designer & expert in maya 3D</Link></div>
                  <div className="job-salary"><span className="fw-500 text-dark">$300-$450</span> / Week</div>
                  <div className="d-flex align-items-center justify-content-between mt-auto">
                    <div className="job-location"><Link to="/job-details-v2">USA, California</Link></div>
                    <Link to="/job-details-v2" className="apply-btn text-center tran3s">APPLY</Link>
                  </div>
                </div> {/* /.job-list-two */}
              </div>
              <div className="item">
                <div className="job-list-two style-two position-relative">
                  <Link to="/job-details-v2" className="logo"><img src="images/logo/media_23.png" alt="" className="m-auto" /></Link>
                  <Link to="/job-details-v2" className="save-btn text-center rounded-circle tran3s" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                  <div><Link to="/job-details-v2" className="job-duration fw-500 part-time">Part-time</Link></div>
                  <div><Link to="/job-details-v2" className="title fw-500 tran3s">Developer & expert in c++ & java.</Link></div>
                  <div className="job-salary"><span className="fw-500 text-dark">$10-$15</span> / Hour</div>
                  <div className="d-flex align-items-center justify-content-between mt-auto">
                    <div className="job-location"><Link to="/job-details-v2">USA, Alaska</Link></div>
                    <Link to="/job-details-v2" className="apply-btn text-center tran3s">APPLY</Link>
                  </div>
                </div> {/* /.job-list-two */}
              </div>
              <div className="item">
                <div className="job-list-two style-two position-relative">
                  <Link to="/job-details-v2" className="logo"><img src="images/logo/media_24.png" alt="" className="m-auto" /></Link>
                  <Link to="/job-details-v2" className="save-btn text-center rounded-circle tran3s" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                  <div><Link to="/job-details-v2" className="job-duration fw-500 part-time">Part-time</Link></div>
                  <div><Link to="/job-details-v2" className="title fw-500 tran3s">Marketing specialist in SEO & Affiliate. </Link></div>
                  <div className="job-salary"><span className="fw-500 text-dark">$40k</span> / Yearly</div>
                  <div className="d-flex align-items-center justify-content-between mt-auto">
                    <div className="job-location"><Link to="/job-details-v2">AUS, Sydney</Link></div>
                    <Link to="/job-details-v2" className="apply-btn text-center tran3s">APPLY</Link>
                  </div>
                </div> {/* /.job-list-two */}
              </div>
              <div className="item">
                <div className="job-list-two style-two position-relative">
                  <Link to="/job-details-v2" className="logo"><img src="images/logo/media_25.png" alt="" className="m-auto" /></Link>
                  <Link to="/job-details-v2" className="save-btn text-center rounded-circle tran3s" title="Save Job"><i className="bi bi-bookmark-dash"></i></Link>
                  <div><Link to="/job-details-v2" className="job-duration fw-500">Fulltime</Link></div>
                  <div><Link to="/job-details-v2" className="title fw-500 tran3s">Lead & Product & Web Designer.</Link></div>
                  <div className="job-salary"><span className="fw-500 text-dark">$2k-3k</span> / Month</div>
                  <div className="d-flex align-items-center justify-content-between mt-auto">
                    <div className="job-location"><Link to="/job-details-v2">UAE, Dubai</Link></div>
                    <Link to="/job-details-v2" className="apply-btn text-center tran3s">APPLY</Link>
                  </div>
                </div> {/* /.job-list-two */}
              </div>
            </div>

            <ul className="slider-arrows slick-arrow-one color-two d-flex justify-content-center style-none sm-mt-20">
              <li className="prev_e slick-arrow"><i className="bi bi-arrow-left"></i></li>
              <li className="next_e slick-arrow"><i className="bi bi-arrow-right"></i></li>
            </ul>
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

export default JobDetailsV1;
