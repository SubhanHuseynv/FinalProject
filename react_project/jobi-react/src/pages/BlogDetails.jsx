import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const BlogDetails = () => {
  return (
    <Layout>
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">Blog</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">Read our blog from top talents</p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
      </div>

      <section className="blog-section pt-100 lg-pt-80">
        <div className="container">
          <div className="border-bottom pb-160 xl-pb-130 lg-pb-80">
            <div className="row">
              <div className="col-lg-8">
                <div className="blog-details-page pe-xxl-5 me-xxl-3">
                  <article className="blog-details-meta">
                    <div className="blog-pubish-date">Digital Marketing . 2 July . By <a href="#">Rashed Ka</a></div>
                    <h2 className="blog-heading">Designer’s checklist for every UX/UI Project.</h2>
                    <div className="img-meta mb-15"><img src="/images/blog/blog_img_32.jpg" alt="" className="lazy-img" /></div>
                    <p>Tomfoolery crikey bits and bobs brilliant bamboozled down the pub amongst brolly hanky panky, cack bonnet arse over tit burke bugger all mate bodge. cillum dolore eu fugiat pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.Suspendisse interdum consectetur libero id faucibu nisl. Lacus vel facilisis volutpat est velit egestas.</p> <br />
                    <p>Tempus imperdiet nulla malesuada pellentesque elit eget gravida cum. Sit amet ris nullam eget felis. Enim praesent elementum facilisis leo. Ultricies leo integer.</p>
                    <div className="img-meta mb-15"><img src="/images/blog/blog_img_33.jpg" alt="" className="lazy-img" /></div>
                    <h5>This response is important for our ability to from mistakes but it also gives rise to self-criticism imperdiet nulla malesu elit.</h5>
                    <p className="pt-15">One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in future The same is true as we experienc the emotional of stress from our instances. We are quickly learn to fear and thus automatically. Lorem ipsum dolor sit amet.</p>
                    <div className="quote-text">
                      <div className="row">
                        <div className="col-xl-10 m-auto">
                          <blockquote>“Everything is designed. <br />Few things are designed well." </blockquote>
                          <div className="name"><span className="fw-500">Brian Reed, </span><span>front-end developer</span></div>
                        </div>
                      </div>
                    </div>
                    <h3>Work Harder & Gain Success</h3>
                    <p>One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in quis elit future. The same Duis aute irure dolor in reprehenderit .</p> <br />
                    <p>is true as we experience the emotional sensation of stress from our firs social rejec ridicule. We quickly learn to fear and thus automatically. potentially stressful situation of wlir ext quiert all kinds, including the most common of all.</p>
                    <div className="bottom-widget border-bottom d-sm-flex align-items-center justify-content-between">
                      <ul className="d-flex tags style-none pb-20">
                        <li>Tag:</li>
                        <li><a href="#">business,</a></li>
                        <li><a href="#">makreting,</a></li>
                        <li><a href="#">tips</a></li>
                      </ul>
                      <ul className="d-flex share-icon align-items-center style-none pb-20">
                        <li>Share:</li>
                        <li><a href="#"><i className="bi bi-google"></i></a></li>
                        <li><a href="#"><i className="bi bi-twitter"></i></a></li>
                        <li><a href="#"><i className="bi bi-instagram"></i></a></li>
                      </ul>
                    </div>
                  </article>

                  <div className="blog-comment-area">
                    <h3 className="blog-inner-title pb-15">2 Comments</h3>
                    <div className="comment d-flex">
                      <img src="/images/blog/avatar_01.jpg" alt="" className="lazy-img user-avatar rounded-circle" />
                      <div className="comment-text">
                        <div className="name fw-500 tx-dark">Al Hasani</div>
                        <div className="date">13 June, 2022, 7:30pm</div>
                        <p>One touch of a red-hot stove is usually all we need to avoid that kind of lorem discomfort in future. The same true we experience </p>
                        <a href="#" className="reply-btn fw-500 tran3s">Reply</a>
                      </div>
                    </div>
                    <div className="comment d-flex">
                      <img src="/images/blog/avatar_02.jpg" alt="" className="lazy-img user-avatar rounded-circle" />
                      <div className="comment-text">
                        <div className="name fw-500 tx-dark">Rashed ka.</div>
                        <div className="date">13 June, 2022, 7:30pm</div>
                        <p>One touch of a red-hot stove is usually all we need to avoid that kind of lorem discomfort in future. The same true we experience </p>
                        <a href="#" className="reply-btn fw-500 tran3s">Reply</a>
                      </div>
                    </div>
                  </div>

                  <div className="blog-comment-form">
                    <h3 className="blog-inner-title">Leave A Comment</h3>
                    <p><Link to="/signup" className="text-decoration-underline">Sign</Link> in to post your comment or signup if you don't have any account.</p>
                    <form action="#" className="mt-30">
                      <div className="input-wrapper mb-35">
                        <label>Name*</label>
                        <input type="text" placeholder="Rashed Kabir" />
                      </div>
                      <div className="input-wrapper mb-40">
                        <label>Email*</label>
                        <input type="email" placeholder="rshdkabir@gmail.com" />
                      </div>
                      <div className="input-wrapper mb-30">
                        <textarea placeholder="Your Comment"></textarea>
                      </div>
                      <button className="btn-ten fw-500 text-white text-center pe-5 ps-5 tran3s">Post Comment</button>
                    </form>
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="blog-sidebar ps-xl-4 md-mt-60">
                  <form action="#" className="search-form position-relative mb-50 lg-mb-40">
                    <input type="text" placeholder="Search..." />
                    <button><i className="bi bi-search"></i></button>
                  </form>

                  <div className="category-list mb-60 lg-mb-40">
                    <h3 className="sidebar-title">Category</h3>
                    <ul className="style-none">
                      <li><a href="#">Education (3)</a></li>
                      <li><a href="#">Information (4)</a></li>
                      <li><a href="#">Interview (2)</a></li>
                      <li><a href="#">Speaking (8)</a></li>
                      <li><a href="#">Skill (5)</a></li>
                      <li><a href="#">Developer (3)</a></li>
                      <li><a href="#">Account (7)</a></li>
                    </ul>
                  </div>
                  <div className="sidebar-recent-news mb-60 lg-mb-40">
                    <h4 className="sidebar-title">Recent News</h4>
                    <div className="news-block d-flex align-items-center pt-20 pb-20 border-top">
                      <div><img src="/images/blog/blog_img_15.jpg" alt="" className="lazy-img" /></div>
                      <div className="post ps-4">
                        <h4 className="mb-5"><Link to="/blog-details" className="title tran3s">10 days quick challange forboost visitors.</Link></h4>
                        <div className="date">23 July, 2022</div>
                      </div>
                    </div>
                    <div className="news-block d-flex align-items-center pt-20 pb-20 border-top">
                      <div><img src="/images/blog/blog_img_16.jpg" alt="" className="lazy-img" /></div>
                      <div className="post ps-4">
                        <h4 className="mb-5"><Link to="/blog-details" className="title tran3s">Easy way to boost your business.</Link></h4>
                        <div className="date">23 July, 2022</div>
                      </div>
                    </div>
                    <div className="news-block d-flex align-items-center pt-20 pb-20 border-top border-bottom">
                      <div><img src="/images/blog/blog_img_17.jpg" alt="" className="lazy-img" /></div>
                      <div className="post ps-4">
                        <h4 className="mb-5"><Link to="/blog-details" className="title tran3s">Introducing new tools for your design.</Link></h4>
                        <div className="date">23 July, 2022</div>
                      </div>
                    </div>
                  </div>
                  <div className="sidebar-keyword">
                    <h4 className="sidebar-title">Keywords</h4>
                    <ul className="style-none d-flex flex-wrap">
                      <li><a href="#">Ideas</a></li>
                      <li><a href="#">Education</a></li>
                      <li><a href="#">Design</a></li>
                      <li><a href="#">Development</a></li>
                      <li><a href="#">Branding</a></li>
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

export default BlogDetails;
