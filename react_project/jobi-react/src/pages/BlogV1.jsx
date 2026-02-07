import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';


const BlogV1 = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = sessionStorage.getItem('blogV1ScrollTop');
      if (saved) {
        const top = parseInt(saved, 10) || 0;
        window.scrollTo({ top, left: 0, behavior: 'auto' });
      }
    }
    return () => {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('blogV1ScrollTop', String(window.scrollY || 0));
      }
    };
  }, []);
  return (
    <>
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

      <section className="blog-section pt-100 lg-pt-80 pb-120 lg-pb-80">
        <div className="container">
          <div className="row">
            <div className="col-xxl-11 m-auto">
              <div className="row">
                <div className="col-lg-8">
                  <article className="blog-meta-two mb-75 lg-mb-40">
                    <figure className="post-img m0">
                      <Link to="/blog-details" className="w-100 d-block"><img src="/images/blog/blog_img_11.jpg" alt="" className="lazy-img w-100 tran4s" /></Link>
                      <Link to="/blog-details" className="tags color-two fw-500">Soltuion</Link>
                    </figure>
                    <div className="post-data mt-35 lg-mt-20">
                      <div className="date"><span className="fw-500 text-dark">Featured -</span> <Link to="/blog-details">18 Jul 2018</Link></div>
                      <Link to="/blog-details"><h4 className="tran3s blog-title">Print, publishing qui visual ux quis layout mockups.</h4></Link>
                      <Link to="/blog-details" className="continue-btn tran3s d-flex align-items-center">
                        <span className="fw-500 me-2">Continue Reading</span>
                        <i className="bi bi-arrow-right"></i>
                      </Link>
                    </div>
                  </article>
                  
                  <article className="blog-meta-two mb-75 lg-mb-40">
                    <figure className="post-img m0">
                      <Link to="/blog-details" className="w-100 d-block"><img src="/images/blog/blog_img_12.jpg" alt="" className="lazy-img w-100 tran4s" /></Link>
                      <Link to="/blog-details" className="tags color-two fw-500">Business</Link>
                    </figure>
                    <div className="post-data mt-35 lg-mt-20">
                      <div className="date"><span className="fw-500 text-dark">Featured -</span> <Link to="/blog-details">18 Jul 2018</Link></div>
                      <Link to="/blog-details"><h4 className="tran3s blog-title">Medieval origins to the digital era, everything there is to know.</h4></Link>
                      <Link to="/blog-details" className="continue-btn tran3s d-flex align-items-center">
                        <span className="fw-500 me-2">Continue Reading</span>
                        <i className="bi bi-arrow-right"></i>
                      </Link>
                    </div>
                  </article>
                  
                  <article className="blog-meta-two mb-75 lg-mb-40">
                    <figure className="post-img m0">
                      <Link to="/blog-details" className="w-100 d-block"><img src="/images/blog/blog_img_13.jpg" alt="" className="lazy-img w-100 tran4s" /></Link>
                      <Link to="/blog-details" className="tags color-two fw-500">Marketing</Link>
                    </figure>
                    <div className="post-data mt-35 lg-mt-20">
                      <div className="date"><span className="fw-500 text-dark">Featured -</span> <Link to="/blog-details">18 Jul 2018</Link></div>
                      <Link to="/blog-details"><h4 className="tran3s blog-title">Quis nostrud exercitation ullamco laboris nisi ut aliquip commodo cons.</h4></Link>
                      <Link to="/blog-details" className="continue-btn tran3s d-flex align-items-center">
                        <span className="fw-500 me-2">Continue Reading</span>
                        <i className="bi bi-arrow-right"></i>
                      </Link>
                    </div>
                  </article>
                  
                  <article className="blog-meta-two mb-75 lg-mb-40">
                    <figure className="post-img m0">
                      <Link to="/blog-details" className="w-100 d-block"><img src="/images/blog/blog_img_14.jpg" alt="" className="lazy-img w-100 tran4s" /></Link>
                      <Link to="/blog-details" className="tags color-two fw-500">Developer</Link>
                    </figure>
                    <div className="post-data mt-35 lg-mt-20">
                      <div className="date"><span className="fw-500 text-dark">Featured -</span> <Link to="/blog-details">18 Jul 2018</Link></div>
                      <Link to="/blog-details"><h4 className="tran3s blog-title">Designer’s Checklist for Every UX/UI Project.</h4></Link>
                      <Link to="/blog-details" className="continue-btn tran3s d-flex align-items-center">
                        <span className="fw-500 me-2">Continue Reading</span>
                        <i className="bi bi-arrow-right"></i>
                      </Link>
                    </div>
                  </article>

                  <ul className="pagination-one d-flex align-items-center style-none pt-10">
                    <li className="active"><a href="#">1</a></li>
                    <li><a href="#">2</a></li>
                    <li><a href="#">3</a></li>
                    <li><a href="#">4</a></li>
                    <li>....</li>
                    <li className="ms-2"><a href="#" className="d-flex align-items-center">Last <img src="/images/icon/icon_50.svg" alt="" className="ms-2" /></a></li>
                  </ul>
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
                  <li className="me-2"><Link to="/job-grid-v3" className="btn-three">Looking for job?</Link></li>
                  <li className="ms-2"><a href="#" className="btn-four" data-bs-toggle="modal" data-bs-target="#loginModal">Upload Cv</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BlogV1;
