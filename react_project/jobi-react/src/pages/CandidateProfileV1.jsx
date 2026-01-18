import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const CandidateProfileV1 = () => {
  return (
    <Layout>
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">Candidate Profile</h2>
                </div>
                <ul className="style-none d-flex justify-content-center page-pagination mt-15">
                  <li><Link to="/">Home</Link></li>
                  <li><i className="bi bi-chevron-right"></i></li>
                  <li>Candidate Profile</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/lazy.svg" data-src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="/images/lazy.svg" data-src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
      </div>

      <section className="candidates-profile pt-100 lg-pt-70 pb-150 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xxl-9 col-lg-8">
              <div className="candidates-profile-details me-xxl-5 pe-xxl-4">
                <div className="inner-card border-style mb-65 lg-mb-40">
                  <h3 className="title">Overview</h3>
                  <p>Hello my name is Ariana Gande Connor and I’m a Financial Supervisor from Netherlands, Rotterdam. In pharetra orci dignissim, blandit mi semper, ultricies diam. Suspendisse malesuada suscipit nunc non volutpat. Sed porta nulla id orci laoreet tempor non consequat enim. Sed vitae aliquam velit. Aliquam Integer vehicula rhoncus molestie. Morbi ornare ipsum sed sem condimentum, et pulvinar tortor luctus. Suspendisse condimentum lorem ut elementum aliquam. </p> <br />
                  <p>Mauris nec erat ut libero vulputate pulvinar. Aliquam ante erat, blandit at pretium et, accumsan ac est. Integer vehicula rhoncus molestie. Morbi ornare ipsum sed sem condimentum, et pulvinar tortor luctus. Suspendisse condimentum lorem ut elementum aliquam. Mauris nec.</p>
                </div>
                <h3 className="title">Intro</h3>
                <div className="video-post d-flex align-items-center justify-content-center mt-25 lg-mt-20 mb-75 lg-mb-50">
                  <a className="fancybox rounded-circle video-icon tran3s text-center" data-fancybox="" href="https://www.youtube.com/embed/aXFSJTjVjw0">
                    <i className="bi bi-play"></i>
                  </a>
                </div>
                <div className="inner-card border-style mb-75 lg-mb-50">
                  <h3 className="title">Education</h3>
                  <div className="time-line-data position-relative pt-15">
                    <div className="info position-relative">
                      <div className="numb fw-500 rounded-circle d-flex align-items-center justify-content-center">1</div>
                      <div className="text_1 fw-500">University of Boston</div>
                      <h4>Bachelor Degree of Design</h4>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin a ipsum tellus. Interdum primis</p>
                    </div>
                    <div className="info position-relative">
                      <div className="numb fw-500 rounded-circle d-flex align-items-center justify-content-center">2</div>
                      <div className="text_1 fw-500">Design Collage</div>
                      <h4>UI/UX Design Course</h4>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin a ipsum tellus. Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>
                    </div>
                  </div>
                </div>
                <div className="inner-card border-style mb-75 lg-mb-50">
                  <h3 className="title">Skills</h3>
                  <ul className="style-none skill-tags d-flex flex-wrap pb-25">
                    <li>Figma</li>
                    <li>HTML5</li>
                    <li>Illustrator</li>
                    <li>Adobe Photoshop</li>
                    <li>WordPress</li>
                    <li>jQuery</li>
                    <li>Web Design</li>
                    <li>Adobe XD</li>
                    <li>CSS</li>
                    <li className="more">3+</li>
                  </ul>
                </div>
                <div className="inner-card border-style mb-60 lg-mb-50">
                  <h3 className="title">Work Experience</h3>
                  <div className="time-line-data position-relative pt-15">
                    <div className="info position-relative">
                      <div className="numb fw-500 rounded-circle d-flex align-items-center justify-content-center">1</div>
                      <div className="text_1 fw-500">02/03/18 - 13/05/20</div>
                      <h4>Product Designer (Google)</h4>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin a ipsum tellus. Interdum et malesuada fames ac ante ipsum primis in faucibus.</p>
                    </div>
                    <div className="info position-relative">
                      <div className="numb fw-500 rounded-circle d-flex align-items-center justify-content-center">2</div>
                      <div className="text_1 fw-500">02/07/20 - 13/09/22</div>
                      <h4>UI/UX Engineer (Adobe)</h4>
                      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin a ipsum tellus. Interdum primis</p>
                    </div>
                  </div>
                </div>
                <h3 className="title">Portfolio</h3>
                <div className="candidate-portfolio-slider">
                    {/* Slider logic can be complex in React without libraries, using simple flex layout for now or you can install slick-carousel */}
                    <div className="row">
                        <div className="col-md-4 mb-3">
                            <div className="item">
                                <a href="#" className="w-100 d-blok"><img src="/images/candidates/CP_01.jpg" alt="" className="w-100" /></a>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="item">
                                <a href="#" className="w-100 d-blok"><img src="/images/candidates/CP_02.jpg" alt="" className="w-100" /></a>
                            </div>
                        </div>
                        <div className="col-md-4 mb-3">
                            <div className="item">
                                <a href="#" className="w-100 d-blok"><img src="/images/candidates/CP_03.jpg" alt="" className="w-100" /></a>
                            </div>
                        </div>
                    </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-3 col-lg-4">
              <div className="cadidate-profile-sidebar ms-xl-5 ms-xxl-0 md-mt-60">
                <div className="cadidate-bio bg-wrapper bg-color mb-60 md-mb-40">
                  <div className="pt-25">
                    <div className="cadidate-avatar m-auto"><img src="/images/lazy.svg" data-src="/images/candidates/img_01.jpg" alt="" className="lazy-img rounded-circle w-100" /></div>
                  </div>
                  <h3 className="cadidate-name text-center">Rashed Kabir</h3>
                  <div className="text-center pb-25"><a href="#" className="invite-btn fw-500">Invite</a></div>
                  <ul className="style-none">
                    <li>
                      <span>Location: </span>
                      <div>Spain, Barcelona </div>
                    </li>
                    <li>
                      <span>Age: </span>
                      <div>28</div>
                    </li>
                    <li>
                      <span>Email: </span>
                      <div><a href="mailto:me@support.com">me@support.com</a></div>
                    </li>
                    <li>
                      <span>Qualification: </span>
                      <div>Master Degree</div>
                    </li>
                    <li>
                      <span>Gender: </span>
                      <div>Male</div>
                    </li>
                    <li>
                      <span>Expected Salary: </span>
                      <div>$3k-$4k/month</div>
                    </li>
                    <li>
                      <span>Social:</span>
                      <div>
                        <a href="#" className="me-3"><i className="bi bi-facebook"></i></a>
                        <a href="#" className="me-3"><i className="bi bi-instagram"></i></a>
                        <a href="#" className="me-3"><i className="bi bi-twitter"></i></a>
                        <a href="#"><i className="bi bi-linkedin"></i></a>
                      </div>
                    </li>
                  </ul>
                  <a href="#" className="btn-ten fw-500 text-white w-100 text-center tran3s mt-15">Download CV</a>
                </div>
                <h4 className="sidebar-title">Location</h4>
                <div className="map-area mb-60 md-mb-40">
                  <div className="gmap_canvas h-100 w-100">
                    <iframe className="gmap_iframe h-100 w-100" src="https://maps.google.com/maps?width=600&amp;height=400&amp;hl=en&amp;q=dhaka collage&amp;t=&amp;z=12&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"></iframe>
                  </div>
                </div>
                <h4 className="sidebar-title">Email Rashed Kabir.</h4>
                <div className="email-form bg-wrapper bg-color">
                  <p>Your email address & profile will be shown to the recipient.</p>
                  <form action="#">
                    <div className="d-sm-flex mb-25">
                      <label htmlFor="name">Name</label>
                      <input type="text" id="name" />
                    </div>
                    <div className="d-sm-flex mb-25">
                      <label htmlFor="email">Email</label>
                      <input type="email" id="email" />
                    </div>
                    <div className="d-sm-flex mb-25 xs-mb-10">
                      <label htmlFor="message">Message</label>
                      <textarea id="message"></textarea>
                    </div>
                    <div className="d-sm-flex">
                      <label htmlFor=""></label>
                      <button className="btn-ten fw-500 text-white flex-fill text-center tran3s">Send </button>
                    </div>
                  </form>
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

export default CandidateProfileV1;
