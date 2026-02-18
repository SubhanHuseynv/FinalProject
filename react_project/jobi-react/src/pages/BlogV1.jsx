import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';


const API_BASE = 'http://localhost:5183';
// Backend BlogSort: 0 = Newest (yeni əvvəl), 1 = Oldest (köhnə əvvəl)
const SORT_NEWEST_FIRST = 0;

const BlogV1 = () => {
  const [searchParams] = useSearchParams();
  const [blogs, setBlogs] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]); 
  const [loading, setLoading] = useState(true);
  
  // Pagination State
  const [totalBlogsCount, setTotalBlogsCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Filter State – URL-dən categoryId oxunur
  const [selectedCategory, setSelectedCategory] = useState(() => {
    const id = searchParams.get('categoryId');
    return id ? Number(id) : null;
  }); 
  const [selectedTags, setSelectedTags] = useState([]); 
  const [searchTerm, setSearchTerm] = useState("");

  const [error, setError] = useState(null); 

  // URL-də categoryId dəyişəndə filteri sinxronlaşdır
  useEffect(() => {
    const id = searchParams.get('categoryId');
    setSelectedCategory(id ? Number(id) : null);
  }, [searchParams]);

  // En yeni 3 blog (sidebar Recent News üçün, filtersiz)
  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        const params = new URLSearchParams({ page: '1', take: '3', Sort: String(SORT_NEWEST_FIRST) });
        const res = await fetch(`${API_BASE}/Blogs?${params}`);
        if (res.ok) {
          const data = await res.json();
          setRecentBlogs(data.items || []);
        }
      } catch (err) {
        console.error("Error fetching recent blogs:", err);
      }
    };
    fetchRecentBlogs();
  }, []);

  // Function to fetch filters (Categories & Tags) - Runs once
  useEffect(() => {
    const fetchFilters = async () => {
        try {
            const [categoriesRes, tagsRes] = await Promise.all([
                fetch(`${API_BASE}/BlogCategories`),
                fetch(`${API_BASE}/BlogTags/blog`)
            ]);

            if (!categoriesRes.ok) throw new Error("Failed to fetch categories");
            // Tags might fail gracefully
            
            const categoriesData = await categoriesRes.json();
            const tagsData = tagsRes.ok ? await tagsRes.json() : [];

            setCategories(categoriesData);
            setTags(tagsData);

        } catch (err) {
            console.error("Error fetching filters:", err);
            // setError(err.message); // Don't block main content if filters fail
        }
    };
    fetchFilters();
  }, []);

  // Function to fetch Blogs based on current state
  const fetchBlogs = async (page, resetList = false) => {
    setLoading(true);
    try {
        const params = new URLSearchParams();
        params.append('page', page);
        params.append('take', itemsPerPage);
        
        if (selectedCategory) params.append('CategoryId', selectedCategory);
        selectedTags.forEach(id => params.append('TagIds', id));
        if (searchTerm) params.append('Keyword', searchTerm);

        console.log(`Fetching blogs: http://localhost:5183/Blogs?${params.toString()}`);

        const res = await fetch(`${API_BASE}/Blogs?${params.toString()}`);
        if (!res.ok) throw new Error(`Failed to fetch blogs: ${res.status}`);

        const data = await res.json();
        // Backend now returns { items: [...], totalCount: number }
        
        if (resetList) {
            setBlogs(data.items);
        } else {
            setBlogs(prev => {
                // Avoid duplicates if any
                const newItems = data.items.filter(item => !prev.some(p => p.id === item.id));
                return [...prev, ...newItems];
            });
        }
        setTotalBlogsCount(data.totalCount);

    } catch (err) {
        console.error("Error fetching blogs:", err);
        setError(err.message);
    } finally {
        setLoading(false);
    }
  };

  // 1. When Filters Change -> Reset to Page 1 and Replace List
  useEffect(() => {
    // Debounce search term if needed, but for now simple effect
    setCurrentPage(1);
    fetchBlogs(1, true);
    
    // Scroll to top with delay to ensure it triggers after DOM updates
    setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
    
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategory, selectedTags, searchTerm]);

  // 2. When Page Changes (Load More) -> Append List
  useEffect(() => {
    if (currentPage > 1) {
        fetchBlogs(currentPage, false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentPage]);


  const toggleTag = (tagId) => {
    // If selecting a tag, we keep multi-select logic.
    // Also clear category if user wants "only that tag" logic, or keep it mixed.
    // Based on user intent "click ledikde yalniz o olan taglar acilsin", let's clear category.
    if (selectedCategory) setSelectedCategory(null);

    setSelectedTags(prev => {
      if (prev.includes(tagId)) {
        return prev.filter(id => id !== tagId); // Unselect
      } else {
        return [...prev, tagId]; // Select
      }
    });
  };

  const handleSearchChange = (e) => {
      setSearchTerm(e.target.value);
  }

  const handleSearchSubmit = (e) => {
      e.preventDefault();
      // Search is already triggered by useEffect on searchTerm, 
      // but preventing default form submission is good.
  }

  // Infinite Scroll Logic
  useEffect(() => {
    let isThrottled = false;
    const handleScroll = () => {
      if (isThrottled) return;
      
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      const clientHeight = document.documentElement.clientHeight || window.innerHeight;

      // Check if near bottom
      if (scrollTop + clientHeight >= scrollHeight - 200) { 
        // Trigger load more ONLY if:
        // 1. Not currently loading
        // 2. We haven't loaded all items yet
        if (!loading && blogs.length < totalBlogsCount) {
             console.log("Loading more...");
             isThrottled = true;
             setCurrentPage(prev => prev + 1);
             setTimeout(() => { isThrottled = false; }, 500); 
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    
    // Restore scroll position logic if needed (simplified here)
    if (typeof window !== 'undefined') {
        const saved = sessionStorage.getItem('blogV1ScrollTop');
        if (saved) {
          const top = parseInt(saved, 10) || 0;
          window.scrollTo({ top, left: 0, behavior: 'auto' });
        }
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
       if (typeof window !== 'undefined') {
        sessionStorage.setItem('blogV1ScrollTop', String(window.scrollY || 0));
      }
    };
  }, [loading, blogs.length, totalBlogsCount]); // Dependencies for closure values

  return (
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

      <section
        className="blog-section position-relative pt-100 lg-pt-80 pb-120 lg-pb-80"
        style={{
          background: 'linear-gradient(180deg, #f8fdf9 0%, #f0faf4 35%, #fcfefc 100%)',
          minHeight: loading && blogs.length === 0 ? '400px' : undefined,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '15%',
            right: '-80px',
            width: '360px',
            height: '360px',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.04) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: '20%',
            left: '-100px',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(5, 150, 105, 0.035) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row">
            <div className="col-xxl-11 m-auto">
              <div className="row">
                <div className="col-lg-8">
                  {/* Blog List */}
                  {blogs.length > 0 ? (
                    blogs.map((blog) => (
                      <article className="blog-meta-two mb-75 lg-mb-40" key={blog.id}>
                        <figure className="post-img m0 rounded-3 overflow-hidden" style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.06)' }}>
                          <Link to={`/blog-details/${blog.id}`} className="w-100 d-block">
                            <img 
                              src={blog.image ? `http://localhost:5183/assets/images/blog/${blog.image}` : "/images/blog/blog_img_11.jpg"} 
                              alt={blog.name || 'Blog'} 
                              className="lazy-img w-100 tran4s" 
                              style={{ height: '450px', objectFit: 'cover', objectPosition: 'center' }}
                              onError={(e) => { e.target.src = "/images/blog/blog_img_11.jpg"; }} 
                            />
                          </Link>
                          <Link to={`/blog-details/${blog.id}`} className="tags color-two fw-500" style={{ fontSize: '14px' }}>
                             {blog.getCategory ? blog.getCategory.name : 'General'}
                          </Link>
                        </figure>
                        <div className="post-data mt-35 lg-mt-20">
                          <div className="date" style={{ fontSize: '14px', color: '#6b7280' }}>
                            <span className="fw-500 text-dark" style={{ fontSize: '18px' }}>Featured -</span> <span style={{ fontSize: '21px' }}>{new Date(blog.createdAt).toDateString()}</span>
                          </div>
                          <Link to={`/blog-details/${blog.id}`}><h4 className="tran3s blog-title" style={{ fontSize: '1.35rem', fontWeight: 600, color: '#111827' }}>{blog.name}</h4></Link>
                          <Link to={`/blog-details/${blog.id}`} className="continue-btn tran3s d-flex align-items-center" style={{ fontSize: '15px', color: '#059669' }}>
                            <span className="fw-500 me-2">Continue Reading</span>
                            <i className="bi bi-arrow-right"></i>
                          </Link>
                        </div>
                      </article>
                    ))
                  ) : !loading && !error ? (
                    <div className="text-center py-5">
                      <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '80px', height: '80px', background: 'rgba(16, 185, 129, 0.1)', color: '#059669' }}>
                        <i className="bi bi-journal-text fs-1" />
                      </div>
                      <h4 className="fw-600 text-dark mb-2">No blogs found</h4>
                      <p className="text-muted mb-0" style={{ fontSize: '15px' }}>Try changing filters or search term.</p>
                    </div>
                  ) : null}
                  
                  {loading && blogs.length === 0 && (
                    <div className="text-center py-5">
                      <div className="spinner-border" role="status" style={{ width: '2.5rem', height: '2.5rem', color: '#059669', borderWidth: '3px' }}>
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="text-muted mt-3 mb-0" style={{ fontSize: '15px' }}>Loading posts...</p>
                    </div>
                  )}
                  {error && (
                    <div className="alert alert-danger d-flex align-items-center" style={{ borderRadius: '12px' }}>
                      <i className="bi bi-exclamation-triangle me-2" /> Error: {error}
                    </div>
                  )}

                </div>

                <div className="col-lg-4">
                  <div className="blog-sidebar ps-xl-4 md-mt-60">
                    <form onSubmit={handleSearchSubmit} className="search-form position-relative mb-50 lg-mb-40">
                      <input 
                        type="text" 
                        placeholder="Search posts..." 
                        value={searchTerm}
                        onChange={handleSearchChange}
                        style={{ borderRadius: '10px', border: '1px solid rgba(16, 185, 129, 0.2)' }}
                      />
                      <button style={{ color: '#059669' }}><i className="bi bi-search"></i></button>
                    </form>

                    {/* Categories – API-dan name və blogCount */}
                    <div className="category-list mb-60 lg-mb-40">
                      <h3 className="sidebar-title mb-2" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Category</h3>
                      <div className="mb-3" style={{ width: '100%', borderBottom: '2px solid rgba(16, 185, 129, 0.3)', height: 0 }} aria-hidden="true" />
                      <ul className="style-none ps-0 mb-0">
                        <li>
                          <Link
                            to="/blog-v1"
                            className={!selectedCategory && selectedTags.length === 0 ? "active-category" : ""}
                            style={{ color: !selectedCategory && selectedTags.length === 0 ? '#059669' : '#374151', fontWeight: !selectedCategory && selectedTags.length === 0 ? 600 : 'normal' }}
                            onClick={() => setSelectedTags([])}
                          >
                            All Categories
                          </Link>
                        </li>
                        {categories.map((category) => (
                          <li key={category.id}>
                            <Link
                              to={`/blog-v1?categoryId=${category.id}`}
                              className={selectedCategory === category.id ? "active-category" : ""}
                              style={{ fontWeight: selectedCategory === category.id ? 600 : 'normal', color: selectedCategory === category.id ? '#059669' : '#374151' }}
                              onClick={() => setSelectedTags([])}
                            >
                              {category.name || 'Unnamed'} <span className="float-end" style={{ color: '#6b7280' }}>({category.blogCount ?? 0})</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Recent News – ən yeni 3 blog */}
                    <div className="sidebar-recent-news mb-60 lg-mb-40">
                      <h4 className="sidebar-title" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Recent News</h4>
                      {recentBlogs.length > 0 ? recentBlogs.map((blog) => (
                        <div className="news-block d-flex align-items-center pt-20 pb-20 border-top" key={blog.id} style={{ borderColor: 'rgba(16, 185, 129, 0.15)' }}>
                          <div className="rounded-3 overflow-hidden flex-shrink-0" style={{ width: '80px', height: '80px', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
                            <img 
                              src={blog.image ? `${API_BASE}/assets/images/blog/${blog.image}` : "/images/blog/blog_img_15.jpg"} 
                              alt={blog.name || 'Blog'} 
                              className="lazy-img w-100 h-100" 
                              style={{ objectFit: 'cover', objectPosition: 'center' }} 
                            />
                          </div>
                          <div className="post ps-4">
                            <h4 className="mb-5" style={{ fontSize: '1rem' }}><Link to={`/blog-details/${blog.id}`} className="title tran3s" style={{ color: '#111827' }}>{blog.name}</Link></h4>
                            <div className="date" style={{ fontSize: '13px', color: '#6b7280' }}>{new Date(blog.createdAt).toDateString()}</div>
                          </div>
                        </div>
                      )) : (
                        <p className="text-muted mb-0 pt-3" style={{ fontSize: '14px' }}>No posts yet.</p>
                      )}
                    </div>

                    <div className="sidebar-keyword">
                      <h4 className="sidebar-title" style={{ fontSize: '1.1rem', fontWeight: 600, color: '#0f766e' }}>Keywords</h4>
                      <ul className="style-none d-flex flex-wrap">
                        {tags.length > 0 ? (
                          tags.map((tag) => (
                            <li key={tag.id}>
                              <a 
                                href="#" 
                                onClick={(e) => { e.preventDefault(); toggleTag(tag.id); }}
                                style={{ 
                                  backgroundColor: selectedTags.includes(tag.id) ? '#059669' : 'rgba(16, 185, 129, 0.1)', 
                                  color: selectedTags.includes(tag.id) ? 'white' : '#047857',
                                  cursor: 'pointer',
                                  borderRadius: '999px',
                                  padding: '6px 14px',
                                  fontSize: '14px',
                                }}
                              >
                                {tag.name}
                              </a>
                            </li>
                          ))
                        ) : (
                          <li>No tags available</li>
                        )}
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
    </div>
  );
};

export default BlogV1;
