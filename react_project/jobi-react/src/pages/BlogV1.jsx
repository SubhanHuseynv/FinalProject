import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';


const BlogV1 = () => {
  const [blogs, setBlogs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [tags, setTags] = useState([]); // New state for tags
  const [loading, setLoading] = useState(true);
  const [visibleCount, setVisibleCount] = useState(4); // Initial number of blogs to show
  const [selectedCategory, setSelectedCategory] = useState(null); // Filter state
  const [selectedTags, setSelectedTags] = useState([]); // Multi-select Filter state for tags

  const filteredBlogs = React.useMemo(() => {
    let result = blogs;
    
    // Filter by Category
    if (selectedCategory) {
      result = result.filter(blog => {
        if (!blog.getCategory) {
            console.warn(`Blog ${blog.id} missing category data`);
            return false;
        }
        return String(blog.getCategory.id) === String(selectedCategory);
      });
    }
    
    // Filter by Tags (Multi-select)
    // Show blog if it matches ANY of the selected tags (OR logic)
    // Alternatively, use EVERY for AND logic depending on preference. usually OR is better for tags.
    if (selectedTags.length > 0) {
      result = result.filter(blog => 
        blog.getTags && blog.getTags.some(tag => selectedTags.includes(tag.id))
      );
    }
    
    return result;
  }, [blogs, selectedCategory, selectedTags]);

  const visibleBlogs = React.useMemo(() => {
    if (!Array.isArray(filteredBlogs)) return [];
    return filteredBlogs.slice(0, visibleCount);
  }, [filteredBlogs, visibleCount]);

  const [error, setError] = useState(null); // New error state

  // Reset pagination when category or tag changes
  useEffect(() => {
    setVisibleCount(4);
  }, [selectedCategory, selectedTags]);

  const toggleTag = (tagId) => {
    // If we select a tag, we might want to keep the category or clear it?
    // Usually tags filter within a category or globally. Let's assume global for now, clearing category.
    // Or we can allow combined filtering. Let's allow combined for flexibility, but user asked for "click ledikde yalniz o olan taglar acilsin"
    // which implies strict filtering. But "bir nece sin secmek" implies multi-select.
    
    // Let's clear category if a tag is clicked to match "yalniz o olan taglar" spirit, but keep multi-select logic.
    if (selectedCategory) setSelectedCategory(null);

    setSelectedTags(prev => {
      if (prev.includes(tagId)) {
        return prev.filter(id => id !== tagId); // Unselect
      } else {
        return [...prev, tagId]; // Select
      }
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Debug log
        console.log("Fetching blogs from http://localhost:5183/Blogs...");

        const [blogsRes, categoriesRes, tagsRes] = await Promise.all([
          fetch('http://localhost:5183/Blogs'),
          fetch('http://localhost:5183/BlogCategories'),
          fetch('http://localhost:5183/BlogTags/blog')
        ]);

        if (!blogsRes.ok) throw new Error(`Failed to fetch blogs: ${blogsRes.status}`);
        if (!categoriesRes.ok) throw new Error(`Failed to fetch categories: ${categoriesRes.status}`);
        // Tags might fail gracefully, so we handle it later or here

        const blogsData = await blogsRes.json();
        const categoriesData = await categoriesRes.json();
        const tagsData = tagsRes.ok ? await tagsRes.json() : [];

        console.log("Blogs Data Received:", blogsData); // Check this in Browser Console
        
        // Validation: Ensure data is actually an array
        if (Array.isArray(blogsData)) {
            setBlogs(blogsData);
        } else {
            console.error("API did not return an array!", blogsData);
            setBlogs([]); 
        }

        setCategories(categoriesData);
        setTags(tagsData);
      } catch (err) {
        console.error("Error fetching data:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    // Scroll event listener for infinite scroll with throttling
    let isThrottled = false;
    const handleScroll = () => {
      if (isThrottled) return;
      
      const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      const clientHeight = document.documentElement.clientHeight || window.innerHeight;

      if (scrollTop + clientHeight >= scrollHeight - 200) { // Load earlier (200px from bottom)
        setVisibleCount((prevCount) => {
           // Only increment if we haven't shown all blogs yet
           if (Array.isArray(filteredBlogs) && prevCount < filteredBlogs.length) {
               return prevCount + 4;
           }
           return prevCount;
        });
        isThrottled = true;
        setTimeout(() => { isThrottled = false; }, 200); // 200ms throttle
      }
    };

    window.addEventListener('scroll', handleScroll);

    // Initial check in case content is shorter than viewport
    handleScroll();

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
  }, [filteredBlogs]);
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
                  {loading ? (
                    <div className="text-center py-5"><h3>Loading...</h3></div>
                  ) : error ? (
                    <div className="alert alert-danger">Error: {error}</div>
                  ) : visibleBlogs.length > 0 ? (
                    visibleBlogs.map((blog) => (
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
                    <p>No blogs found.</p>
                  )}
                </div>

                <div className="col-lg-4">
                  <div className="blog-sidebar ps-xl-4 md-mt-60">
                    <form action="#" className="search-form position-relative mb-50 lg-mb-40">
                      <input type="text" placeholder="Search..." />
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
                              {category.name} <span className="float-end">({blogs.filter(blog => blog.getCategory && blog.getCategory.id === category.id).length})</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="sidebar-recent-news mb-60 lg-mb-40">
                      <h4 className="sidebar-title">Recent News</h4>
                      {[...blogs]
                        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)) // Sort by date descending
                        .slice(0, 3)
                        .map((blog) => (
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
