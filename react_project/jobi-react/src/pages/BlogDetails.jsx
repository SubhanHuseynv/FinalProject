import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { API_BASE } from '../api/config';
import { isAuthenticated } from '../api/authService';
const SORT_NEWEST_FIRST = 0;

const BlogDetails = () => {
  const { id } = useParams();
  const [authState, setAuthState] = useState(isAuthenticated());
  const [blog, setBlog] = useState(null);
  const [categories, setCategories] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [additionalImgIndex, setAdditionalImgIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogRes, categoriesRes] = await Promise.all([
          fetch(`${API_BASE}/Blogs/${id}`),
          fetch(`${API_BASE}/BlogCategories`)
        ]);

        if (blogRes.ok) {
          const blogData = await blogRes.json();
          setBlog(blogData);
          setAdditionalImgIndex(0);
        }
        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json();
          setCategories(categoriesData);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        const params = new URLSearchParams({ page: '1', take: '6', Sort: String(SORT_NEWEST_FIRST) });
        const res = await fetch(`${API_BASE}/Blogs?${params}`);
        if (res.ok) {
          const data = await res.json();
          const items = data.items || data.Items || [];
          const currentId = String(id);
          const others = items.filter((b) => String(b.id) !== currentId).slice(0, 3);
          setRecentBlogs(others);
        }
      } catch (err) {
        console.error("Error fetching recent blogs:", err);
      }
    };
    fetchRecentBlogs();
  }, [id]);

  useEffect(() => {
    const onAuthChange = () => setAuthState(isAuthenticated());
    window.addEventListener('auth-change', onAuthChange);
    return () => window.removeEventListener('auth-change', onAuthChange);
  }, []);

  if (loading) {
    return (
      <>
        <div className="main-page-wrapper">
          <div className="inner-banner-one position-relative">
            <div className="container-fluid px-xxl-5 px-xl-4" style={{ maxWidth: '1600px', margin: '0 auto' }}>
              <div className="position-relative">
                <div className="row">
                  <div className="col-xl-7 m-auto text-center">
                    <div className="title-two">
                      <h2 className="text-white mb-3" style={{ letterSpacing: '-0.02em', fontWeight: 700 }}>Blog</h2>
                    </div>
                    <p className="text-lg text-white mt-30 lg-mt-20 mb-0" style={{ opacity: 0.95 }}>Read our blog from top talents</p>
                  </div>
                </div>
              </div>
            </div>
            <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
            <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
          </div>
          <section className="position-relative pt-100 lg-pt-80 pb-100 lg-pb-70" style={{ background: 'linear-gradient(180deg, #f8fdf9 0%, #f0faf4 35%, #fcfefc 100%)' }}>
            <div className="container text-center py-5">
              <div className="spinner-border" role="status" style={{ width: '2.5rem', height: '2.5rem', color: '#059669', borderWidth: '3px' }}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted mt-3 mb-0" style={{ fontSize: '15px' }}>Loading post...</p>
            </div>
          </section>
        </div>
      </>
    );
  }

  if (!blog) {
    return (
      <>
        <div className="main-page-wrapper">
          <div className="inner-banner-one position-relative">
            <div className="container-fluid px-xxl-5 px-xl-4" style={{ maxWidth: '1600px', margin: '0 auto' }}>
              <div className="position-relative">
                <div className="row">
                  <div className="col-xl-7 m-auto text-center">
                    <div className="title-two">
                      <h2 className="text-white mb-3" style={{ letterSpacing: '-0.02em', fontWeight: 700 }}>Blog</h2>
                    </div>
                    <p className="text-lg text-white mt-30 lg-mt-20 mb-0" style={{ opacity: 0.95 }}>Read our blog from top talents</p>
                  </div>
                </div>
              </div>
            </div>
            <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
            <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
          </div>
          <section className="position-relative pt-100 lg-pt-80 pb-100 lg-pb-70" style={{ background: 'linear-gradient(180deg, #f8fdf9 0%, #f0faf4 35%, #fcfefc 100%)' }}>
            <div className="container text-center py-5">
              <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px', background: 'rgba(16, 185, 129, 0.1)', color: '#059669' }}>
                <i className="bi bi-journal-x fs-1" />
              </div>
              <h4 className="fw-600 text-dark mb-2">Blog not found</h4>
              <p className="text-muted mb-0" style={{ fontSize: '15px' }}>The post may have been removed or the link is incorrect.</p>
              <Link to="/blog" className="btn btn-success mt-3" style={{ backgroundColor: '#059669', borderColor: '#059669' }}>Back to Blog</Link>
            </div>
          </section>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="main-page-wrapper">
      <div className="inner-banner-one position-relative">
        <div className="container-fluid px-xxl-5 px-xl-4" style={{ maxWidth: '1600px', margin: '0 auto' }}>
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-7 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white mb-3" style={{ letterSpacing: '-0.02em', fontWeight: 700 }}>Blog</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20 mb-0" style={{ opacity: 0.95, maxWidth: '420px', margin: '0 auto' }}>
                  Read our blog from top talents
                </p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
      </div>

      <section className="blog-section position-relative pt-100 lg-pt-80 pb-100 lg-pb-80" style={{ background: 'linear-gradient(180deg, #f8fdf9 0%, #f0faf4 35%, #fcfefc 100%)' }}>
        <div className="container">
          <div className="border-bottom pb-160 xl-pb-130 lg-pb-80" style={{ borderColor: 'rgba(16, 185, 129, 0.15)' }}>
            <div className="row">
              <div className="col-lg-8">
                <div className="blog-details-page pe-xxl-5 me-xxl-3">
                  <article className="blog-details-meta">
                    <div className="blog-pubish-date" style={{ fontSize: '18px', color: '#6b7280' }}>{new Date(blog.createdAt).toDateString()} · By <span style={{ color: '#059669' }}>{blog.createdBy}</span></div>
                    <h2 className="blog-heading" style={{ fontSize: '28px', fontWeight: 700, color: '#111827', marginTop: '8px' }}>{blog.name}</h2>
                    {(() => {
                      const images = blog.images || blog.Images || [];
                      const mainImgObj = images.find((i) => i.isPrimary) || images[0];
                      const getImgSrc = (img) => {
                        if (!img) return null;
                        const url = typeof img === 'object' ? (img.secureUrl ?? img.SecureUrl ?? img.imageName ?? img.ImageName) : img;
                        if (!url) return null;
                        if (String(url).startsWith('http')) return url;
                        return `${API_BASE}/assets/images/blog/${url}`;
                      };
                      const mainImg = getImgSrc(mainImgObj) || getImgSrc(blog.mainImage ?? blog.MainImage) || '/images/blog/blog_img_32.jpg';
                      const additionalImgs = mainImgObj ? images.filter((i) => i !== mainImgObj) : images.slice(1);
                      const videoUrl = blog.videoUrl ?? blog.VideoUrl;
                      return (
                        <>
                    <div className="blog-main-image img-meta mb-15 rounded-3 overflow-hidden d-flex justify-content-center">
                      <img src={mainImg} alt={blog.name || 'Blog'} className="lazy-img blog-image" onError={(e) => { e.target.src = '/images/blog/blog_img_32.jpg'; }} />
                    </div>
                    {additionalImgs.length > 0 && (
                      <div className="additional-images mb-4">
                        <h4 className="mb-3" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Additional images</h4>
                        <div className="blog-additional-image position-relative rounded-3 overflow-hidden d-flex justify-content-center">
                          <img
                            src={getImgSrc(additionalImgs[additionalImgIndex]) || '/images/blog/blog_img_32.jpg'}
                            alt={`${blog.name || 'Blog'} - ${additionalImgIndex + 1}`}
                            className="lazy-img blog-image"
                            onError={(e) => { e.target.src = '/images/blog/blog_img_32.jpg'; }}
                          />
                          {additionalImgs.length > 1 && (
                            <>
                              <button
                                type="button"
                                className="position-absolute top-50 start-0 translate-middle-y btn btn-light rounded-circle shadow-sm border-0 d-flex align-items-center justify-content-center"
                                style={{ width: '44px', height: '44px', left: '12px', zIndex: 2 }}
                                onClick={() => setAdditionalImgIndex((i) => (i <= 0 ? additionalImgs.length - 1 : i - 1))}
                                aria-label="Previous"
                              >
                                <i className="bi bi-chevron-left fs-4"></i>
                              </button>
                              <button
                                type="button"
                                className="position-absolute top-50 end-0 translate-middle-y btn btn-light rounded-circle shadow-sm border-0 d-flex align-items-center justify-content-center"
                                style={{ width: '44px', height: '44px', right: '12px', zIndex: 2 }}
                                onClick={() => setAdditionalImgIndex((i) => (i >= additionalImgs.length - 1 ? 0 : i + 1))}
                                aria-label="Next"
                              >
                                <i className="bi bi-chevron-right fs-4"></i>
                              </button>
                              <div className="position-absolute bottom-0 start-0 end-0 text-center py-2" style={{ background: 'linear-gradient(transparent, rgba(0,0,0,0.5))', color: '#fff', fontSize: '14px' }}>
                                {additionalImgIndex + 1} / {additionalImgs.length}
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    )}
                    {videoUrl && (
                      <div className="blog-video mb-15 rounded-3 overflow-hidden" style={{ width: '100%', maxWidth: '560px', height: '315px', margin: '0 auto' }}>
                        <video controls className="w-100 h-100" style={{ objectFit: 'contain' }} src={String(videoUrl).startsWith('http') ? videoUrl : `${API_BASE}/assets/videos/${videoUrl}`}>
                          Your browser does not support the video tag.
                        </video>
                      </div>
                    )}
                        </>
                      );
                    })()}
                    {(() => {
                      const content = blog.mainContent || blog.MainContent;
                      if (content && content !== 'string' && content.trim() !== '') {
                        return <div className="blog-content" dangerouslySetInnerHTML={{ __html: content }} />;
                      }
                      return null;
                    })()}

                    {(blog.link || blog.Link) && (
                      <p className="mt-4 mb-0" style={{ fontSize: '20px', color: '#6b7280' }}>
                        Link: <a href={(blog.link || blog.Link).startsWith('http') ? (blog.link || blog.Link) : `/blog/${blog.link || blog.Link}`} target="_blank" rel="noopener noreferrer" style={{ color: '#059669' }}>{blog.link || blog.Link}</a>
                      </p>
                    )}
                    
                    <div className="bottom-widget border-bottom d-sm-flex align-items-center justify-content-between" style={{ borderColor: 'rgba(16, 185, 129, 0.15)', paddingBottom: '24px' }}>
                      <ul className="d-flex tags style-none pb-20 mb-0 flex-wrap gap-2 align-items-center" style={{ fontSize: '19px' }}>
                        <li className="fw-500" style={{ color: '#6b7280' }}>Category:</li>
                        <li>
                          {(() => {
                            const category = blog.getCategory || blog.GetCategory;
                            if (category && category.name) {
                              return (
                                <Link to={`/blog?categoryId=${category.id}`} style={{ color: '#059669' }}>{category.name}</Link>
                              );
                            }
                            if (blog.categoryId && categories.length > 0) {
                              const foundCategory = categories.find(cat => cat.id === blog.categoryId || cat.id === blog.CategoryId);
                              if (foundCategory && foundCategory.name) {
                                return (
                                  <Link to={`/blog?categoryId=${foundCategory.id}`} style={{ color: '#059669' }}>{foundCategory.name}</Link>
                                );
                              }
                            }
                            return null;
                          })()}
                        </li>
                      </ul>
                      {typeof window !== 'undefined' && localStorage.getItem('isAuthenticated') === 'true' && (
                        <ul className="d-flex share-icon align-items-center style-none pb-20 mb-0">
                          <li className="fw-500 me-2" style={{ color: '#6b7280' }}>Share:</li>
                          <li><a href="#" style={{ color: '#059669' }}><i className="bi bi-google"></i></a></li>
                          <li><a href="#" style={{ color: '#059669' }}><i className="bi bi-twitter"></i></a></li>
                          <li><a href="#" style={{ color: '#059669' }}><i className="bi bi-instagram"></i></a></li>
                        </ul>
                      )}
                    </div>
                  </article>

                  <div className="blog-comment-area">
                    <h3 className="blog-inner-title pb-15" style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f766e' }}>2 Comments</h3>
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
                    <h3 className="blog-inner-title" style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0f766e' }}>Leave A Comment</h3>
                    <p style={{ color: '#6b7280', fontSize: '15px' }}><Link to="/signup" className="text-decoration-underline" style={{ color: '#059669' }}>Sign</Link> in to post your comment or signup if you don't have any account.</p>
                    <form action="#" className="mt-30">
                      <div className="input-wrapper mb-35">
                        <label style={{ fontWeight: 500, color: '#374151' }}>Name*</label>
                        <input type="text" placeholder="Rashed Kabir" style={{ borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }} />
                      </div>
                      <div className="input-wrapper mb-40">
                        <label style={{ fontWeight: 500, color: '#374151' }}>Email*</label>
                        <input type="email" placeholder="rshdkabir@gmail.com" style={{ borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }} />
                      </div>
                      <div className="input-wrapper mb-30">
                        <textarea placeholder="Your Comment" style={{ borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}></textarea>
                      </div>
                      <button className="btn-ten fw-500 text-white text-center pe-5 ps-5 tran3s" style={{ backgroundColor: '#059669', borderColor: '#059669', borderRadius: '10px' }}>Post Comment</button>
                    </form>
                  </div>
                </div>
              </div>

              <div className="col-lg-4">
                <div className="blog-sidebar ps-xl-4 md-mt-60">
                  <div className="category-list mb-60 lg-mb-40">
                    <h3 className="sidebar-title mb-2" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Category</h3>
                    <div className="mb-3" style={{ width: '100%', borderBottom: '2px solid rgba(16, 185, 129, 0.3)', height: 0 }} aria-hidden="true" />
                    <ul className="style-none ps-0 mb-0">
                      <li>
                        <Link to="/blog" style={{ color: '#374151' }}>All Categories</Link>
                      </li>
                      {categories.map((category) => (
                        <li key={category.id}>
                          <Link to={`/blog?categoryId=${category.id}`} style={{ color: '#374151' }}>
                            {category.name || 'Unnamed'} <span className="float-end" style={{ color: '#6b7280' }}>({category.blogCount ?? 0})</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="sidebar-recent-news mb-60 lg-mb-40">
                    <h4 className="sidebar-title" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Recent News</h4>
                    {recentBlogs.length > 0 ? recentBlogs.map((item, index) => (
                      <div
                        key={item.id}
                        className="news-block d-flex align-items-center pt-20 pb-20 border-top"
                        style={{ borderColor: 'rgba(16, 185, 129, 0.15)', borderBottom: index === recentBlogs.length - 1 ? '1px solid rgba(16, 185, 129, 0.15)' : undefined }}
                      >
                        <div className="rounded-3 overflow-hidden flex-shrink-0" style={{ width: '80px', height: '80px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                          <img
                            src={(() => {
                              const u = item.imageSecureUrl ?? item.image;
                              if (!u) return '/images/blog/blog_img_15.jpg';
                              return String(u).startsWith('http') ? u : `${API_BASE}/assets/images/blog/${u}`;
                            })()}
                            alt={item.name || 'Blog'}
                            className="lazy-img w-100 h-100"
                            style={{ objectFit: 'cover', objectPosition: 'center' }}
                            onError={(e) => { e.target.src = '/images/blog/blog_img_15.jpg'; }}
                          />
                        </div>
                        <div className="post ps-4">
                          <h4 className="mb-5" style={{ fontSize: '1rem' }}>
                            <Link to={`/blog/${item.id}`} className="title tran3s" style={{ color: '#111827' }}>{item.name}</Link>
                          </h4>
                          <div className="date" style={{ fontSize: '13px', color: '#6b7280' }}>{item.createdAt ? new Date(item.createdAt).toDateString() : ''}</div>
                        </div>
                      </div>
                    )) : (
                      <p className="text-muted mb-0 pt-3" style={{ fontSize: '14px' }}>No other posts yet.</p>
                    )}
                  </div>
                  <div className="sidebar-keyword">
                    <h4 className="sidebar-title" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Keywords</h4>
                    <ul className="style-none d-flex flex-wrap gap-2">
                      {blog.getTags && blog.getTags.length > 0 ? (
                        blog.getTags.map((tag, index) => (
                          <li key={index}><Link to="/blog" className="rounded-pill px-3 py-1" style={{ fontSize: '14px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#047857' }}>{tag.name}</Link></li>
                        ))
                      ) : (
                        <li><span className="rounded-pill px-3 py-1 text-muted" style={{ fontSize: '14px' }}>No tags</span></li>
                      )}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {!authState && (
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
                  <li className="me-2"><Link to="/jobs" className="btn-three">Looking for job?</Link></li>
                  <li className="ms-2"><Link to="/signup" className="btn-four">Post a job</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}
      </div>
    </>
  );
};

export default BlogDetails;
