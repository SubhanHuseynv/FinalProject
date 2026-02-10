import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';


const BlogV1 = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]); 
  const [loading, setLoading] = useState(true);
  
  // Pagination State
  const [totalBlogsCount, setTotalBlogsCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  // Filter State
  const [selectedCategory, setSelectedCategory] = useState(null); 
  const [selectedTags, setSelectedTags] = useState([]); 
  const [searchTerm, setSearchTerm] = useState("");

  const [error, setError] = useState(null); 

  // Function to fetch filters (Categories & Tags) - Runs once
  useEffect(() => {
    const fetchFilters = async () => {
        try {
            const [categoriesRes, tagsRes] = await Promise.all([
                fetch('http://localhost:5183/BlogCategories'),
                fetch('http://localhost:5183/BlogTags/blog')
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

        const res = await fetch(`http://localhost:5183/Blogs?${params.toString()}`);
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
                  {/* Blog List */}
                  {blogs.length > 0 ? (
                    blogs.map((blog) => (
                      <article className="blog-meta-two mb-75 lg-mb-40" key={blog.id}>
                        <figure className="post-img m0">
                          <Link to={`/blog-details/${blog.id}`} className="w-100 d-block">
                            <img 
                              src={blog.image ? `http://localhost:5183/assets/images/blog/${blog.image}` : "/images/blog/blog_img_11.jpg"} 
                              alt="" 
                              className="lazy-img w-100 tran4s" 
                              style={{ height: '450px', objectFit: 'cover' }}
                              onError={(e) => { e.target.src = "/images/blog/blog_img_11.jpg"; }} 
                            />
                          </Link>
                          <Link to={`/blog-details/${blog.id}`} className="tags color-two fw-500">
                             {blog.getCategory ? blog.getCategory.name : 'General'}
                          </Link>
                        </figure>
                        <div className="post-data mt-35 lg-mt-20">
                          <div className="date">
                            <span className="fw-500 text-dark">Featured -</span> <Link to={`/blog-details/${blog.id}`}>{new Date(blog.createdAt).toDateString()}</Link>
                          </div>
                          <Link to={`/blog-details/${blog.id}`}><h4 className="tran3s blog-title">{blog.name}</h4></Link>
                          <Link to={`/blog-details/${blog.id}`} className="continue-btn tran3s d-flex align-items-center">
                            <span className="fw-500 me-2">Continue Reading</span>
                            <i className="bi bi-arrow-right"></i>
                          </Link>
                        </div>
                      </article>
                    ))
                  ) : (
                    !loading && <p>No blogs found.</p>
                  )}
                  
                  {loading && <div className="text-center py-5"><h3>Loading...</h3></div>}
                  {error && <div className="alert alert-danger">Error: {error}</div>}

                </div>

                <div className="col-lg-4">
                  <div className="blog-sidebar ps-xl-4 md-mt-60">
                    <form onSubmit={handleSearchSubmit} className="search-form position-relative mb-50 lg-mb-40">
                      <input 
                        type="text" 
                        placeholder="Search..." 
                        value={searchTerm}
                        onChange={handleSearchChange}
                      />
                      <button><i className="bi bi-search"></i></button>
                    </form>

                    {/* Categories */}
                    <div className="category-list mb-60 lg-mb-40">
                      <h3 className="sidebar-title">Category</h3>
                      <ul className="style-none">
                        <li>
                          <a href="#" onClick={(e) => { e.preventDefault(); setSelectedCategory(null); setSelectedTags([]); }} className={!selectedCategory && selectedTags.length === 0 ? "active-category" : ""}>
                            All Categories
                          </a>
                        </li>
                        {categories.map((category) => (
                          <li key={category.id}>
                            <a 
                              href="#" 
                              onClick={(e) => { e.preventDefault(); setSelectedCategory(category.id); setSelectedTags([]); }}
                              className={selectedCategory === category.id ? "active-category" : ""}
                              style={{ fontWeight: selectedCategory === category.id ? 'bold' : 'normal', color: selectedCategory === category.id ? '#00bf58' : '' }}
                            >
                              {category.name} 
                              {/* Backend counting per category is expensive/not provided in separate API usually, we can remove count or fetch aggregation if needed. 
                                  Currently, filtering "all blogs" to count is not feasible with server-side pagination. 
                                  We will omit the count for now or display it if the API supports it. 
                                  The previous code did client-side counting which is now impossible without fetching ALL data.
                                  Better to remove the count. 
                              */}
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    {/* Recent News - We can fetch top 3 newest separately or just use the first 3 from the main list if sorted by date */}
                    <div className="sidebar-recent-news mb-60 lg-mb-40">
                      <h4 className="sidebar-title">Recent News</h4>
                      {/* For simplicity, showing top 3 from current list if available, or we could make a separate API call for "recent" */}
                      {blogs.slice(0, 3).map((blog) => (
                        <div className="news-block d-flex align-items-center pt-20 pb-20 border-top" key={blog.id}>
                          <div>
                            <img 
                              src={blog.image ? `http://localhost:5183/assets/images/blog/${blog.image}` : "/images/blog/blog_img_15.jpg"} 
                              alt="" 
                              className="lazy-img" 
                              style={{ width: '80px', height: '80px', objectFit: 'cover' }} 
                            />
                          </div>
                          <div className="post ps-4">
                            <h4 className="mb-5"><Link to={`/blog-details/${blog.id}`} className="title tran3s">{blog.name}</Link></h4>
                            <div className="date">{new Date(blog.createdAt).toDateString()}</div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="sidebar-keyword">
                      <h4 className="sidebar-title">Keywords</h4>
                      <ul className="style-none d-flex flex-wrap">
                        {tags.length > 0 ? (
                          tags.map((tag) => (
                            <li key={tag.id}>
                              <a 
                                href="#" 
                                onClick={(e) => { e.preventDefault(); toggleTag(tag.id); }}
                                style={{ 
                                  backgroundColor: selectedTags.includes(tag.id) ? '#00bf58' : '', 
                                  color: selectedTags.includes(tag.id) ? 'white' : '',
                                  cursor: 'pointer'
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
    </>
  );
};

export default BlogV1;
