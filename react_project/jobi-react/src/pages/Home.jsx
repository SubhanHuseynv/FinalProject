import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const BASE_URL = "http://localhost:5183";

// Smart mapping for icons, colors and groups based on keywords - GREEN THEME
const getCategoryStyle = (name) => {
  const lowerName = name.toLowerCase();
  
  if (lowerName.includes('developer') || lowerName.includes('software') || lowerName.includes('engineer')) {
    return { icon: 'bi-code-slash', color: '#005500', bg: 'rgba(0, 85, 0, 0.1)' };
  }
  if (lowerName.includes('design') || lowerName.includes('ui') || lowerName.includes('ux') || lowerName.includes('art')) {
    return { icon: 'bi-palette', color: '#2E8B57', bg: 'rgba(46, 139, 87, 0.1)' };
  }
  if (lowerName.includes('market') || lowerName.includes('sales') || lowerName.includes('business')) {
    return { icon: 'bi-graph-up-arrow', color: '#3CB371', bg: 'rgba(60, 179, 113, 0.1)' };
  }
  if (lowerName.includes('data') || lowerName.includes('analyst')) {
    return { icon: 'bi-bar-chart-fill', color: '#228B22', bg: 'rgba(34, 139, 34, 0.1)' };
  }
  if (lowerName.includes('manager') || lowerName.includes('lead')) {
    return { icon: 'bi-people-fill', color: '#006400', bg: 'rgba(0, 100, 0, 0.1)' };
  }
  if (lowerName.includes('support') || lowerName.includes('help')) {
    return { icon: 'bi-headset', color: '#66CDAA', bg: 'rgba(102, 205, 170, 0.1)' };
  }
  
  // Default
  return { icon: 'bi-briefcase', color: '#556B2F', bg: 'rgba(85, 107, 47, 0.1)' };
};

const Home = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    const fetchCategories = async () => {
       try {
         const response = await fetch(`${BASE_URL}/Categories?page=1&take=6`);
         if (response.ok) {
           const data = await response.json();
           // Map styles to categories
           const styledCategories = data.map(cat => ({
             ...cat,
             style: getCategoryStyle(cat.name)
           }));
           setCategories(styledCategories);
         }
       } catch (error) {
         console.error("Error fetching categories:", error);
       }
     };

    fetchCategories();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/job-grid-v3', { state: { searchTerm, scrollTop: true } });
  };
  const handleUploadClick = (e) => {
    if (typeof window !== 'undefined' && localStorage.getItem('isAuthenticated') !== 'true') {
      e.preventDefault();
      e.stopPropagation();
      const el = document.getElementById('loginModal');
      if (el && window.bootstrap && window.bootstrap.Modal) {
        window.bootstrap.Modal.getOrCreateInstance(el).show();
      }
    }
  };
  const handleAuthClick = (e) => {
    if (typeof window !== 'undefined' && localStorage.getItem('isAuthenticated') !== 'true') {
      e.preventDefault();
      const el = document.getElementById('loginModal');
      if (el && window.bootstrap && window.bootstrap.Modal) {
        window.bootstrap.Modal.getOrCreateInstance(el).show();
      }
    }
  };
  return (
    <>
      {/* Hero Banner */}
      <div className="hero-banner-one position-relative">
        <div className="container">
          <div className="position-relative pt-200 md-pt-150 pb-150 xl-pb-120 md-pb-80">
            <div className="row">
              <div className="col-lg-6">
                <h1>Find & Hire <span>Top 3% of expert on jobi.</span></h1>
                <p className="text-lg text-white mt-40 md-mt-30 mb-50 md-mb-30">We delivered blazing fast & striking work solution</p>
              </div>
            </div>
            <div className="position-relative">
              <div className="row">
                <div className="col-xl-9 col-lg-8">
                  <div className="job-search-one position-relative me-xl-5">
                    <form onSubmit={handleSearch}>
                      <div className="row">
                        <div className="col-md-9">
                          <div className="input-box">
                            <input 
                              type="text" 
                              className="form-control form-control-lg search-input" 
                              placeholder="What are you looking for?" 
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                            />
                          </div>
                        </div>
                        <div className="col-md-3 d-flex justify-content-end">
                          <button type="submit" className="fw-500 text-uppercase h-100 tran3s search-btn">Search</button>
                        </div>
                      </div>
                    </form>
                    <ul className="tags d-flex flex-wrap style-none mt-20">
                      <li className="fw-500 text-white me-2">Populer:</li>
                      <li><Link to="/job-grid-v3" state={{ scrollTop: true }}>Design</Link></li>
                      <li><Link to="/job-grid-v3" state={{ scrollTop: true }}>Art</Link></li>
                      <li><Link to="/job-grid-v3" state={{ scrollTop: true }}>Business</Link></li>
                      <li><Link to="/job-grid-v3" state={{ scrollTop: true }}>Video Editing</Link></li>
                    </ul>
                  </div>
                  {/* /.job-search-one */}
                </div>
              </div>
            </div>

            <div className="img-box">
              <img src="/images/shape/shape_01.svg" alt="" className="lazy-img shapes" />
              <img src="/images/assets/img_01.jpg" alt="" className="lazy-img w-100" />
            </div>
            {/* /.img-box */}
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="lazy-img shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="lazy-img shapes shape_02" />
      </div> {/* /.hero-banner-one */}

      {/* Category Section One */}
      <section className="category-section-one bg-color position-relative pt-180 xl-pt-150 lg-pt-80 pb-140 xl-pb-120 lg-pb-60">
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-lg-6">
              <div className="title-one">
                <h2>Most <span className="position-relative">Demanding <img src="/images/shape/shape_04.svg" alt="" className="lazy-img shapes shape" /></span> Categories.</h2>
              </div>
            </div>
            <div className="col-xxl-5 col-lg-6">
              <p className="text-md mb-25 lg-mb-10 md-mt-20">Together with useful notifications, collaboration, insights, and improvement tip lorem etc.</p>
              <Link to="/job-grid-v3" state={{ scrollTop: true }} className="btn-two d-none d-lg-inline-block">Explore all fields</Link>
            </div>
          </div>
          <div className="card-wrapper row justify-content-center mt-75 lg-mt-40 md-mt-10">
            {categories.map((cat, index) => (
              <div className="card-style-one text-center mt-20 wow fadeInUp" data-wow-delay={`${0.1 * index}s`} key={cat.id}>
                <Link to={`/job-grid-v3?categoryId=${cat.id}`} state={{ scrollTop: true }} className="bg wrapper h-100 d-flex flex-column align-items-center justify-content-center">
                  <div className="icon d-flex align-items-center justify-content-center rounded-circle" style={{backgroundColor: cat.style.bg, width: '80px', height: '80px', margin: '0 auto 20px', overflow: 'hidden'}}>
                    {cat.image ? (
                      <img 
                        src={`${BASE_URL}/assets/images/jobCategories/${cat.image}`} 
                        alt={cat.name} 
                        className="lazy-img" 
                        style={{width: '100%', height: '100%', objectFit: 'cover'}}
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'block';
                        }}
                      />
                    ) : null}
                    <i 
                      className={`bi ${cat.style.icon}`} 
                      style={{
                        color: cat.style.color, 
                        fontSize: '32px',
                        display: cat.image ? 'none' : 'block'
                      }}
                    ></i>
                  </div>
                  <div className="title fw-500">{cat.name}</div>
                  <div className="total-job">{cat.jobCount} Jobs</div>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-40">
            <Link to="/job-categories" className="btn-two d-inline-flex align-items-center justify-content-center">
              <span className="me-2">View all categories</span>
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>
        </div>
        <img src="/images/shape/shape_05.svg" alt="" className="lazy-img shapes shape_01" />
      </section>
      {/* ./category-section-one */}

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
                <Link to="/signup" className="btn-one lg mt-50 md-mt-30" onClick={handleAuthClick}>Post a Job</Link>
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

      {/* Expert Section */}
      <section className="expert-section-one position-relative mt-180 xl-mt-150 lg-mt-100">
        <div className="container position-relative">
          <div className="row">
            <div className="col-md-7">
              <div className="title-one text-center text-md-start mb-65 md-mb-50">
                <h2>Find the best <span className="position-relative">talented <img src="/images/shape/shape_04.svg" alt="" className="lazy-img shapes shape" /></span> expert in jobi.</h2>
              </div>
            </div>
          </div>

          <div className="expert-slider-one">
            <div className="item">
              <div className="card-style-three text-center">
                <div className="img-meta mb-40 lg-mb-20">
                  <img src="/images/assets/img_05.jpg" alt="" className="m-auto" />
                </div>
                <a href="#" className="name text-md fw-500 text-dark">Julie Ake</a>
                <div className="post">Product Designer</div>
              </div>
              {/* /.card-style-three */}
            </div>
            {/* /.item */}
            <div className="item">
              <div className="card-style-three text-center">
                <div className="img-meta mb-40 lg-mb-20">
                  <img src="/images/assets/img_06.jpg" alt="" className="m-auto" />
                </div>
                <a href="#" className="name text-md fw-500 text-dark">Juan Marko</a>
                <div className="post">Java Developer</div>
              </div>
              {/* /.card-style-three */}
            </div>
            {/* /.item */}
            <div className="item">
              <div className="card-style-three text-center">
                <div className="img-meta mb-40 lg-mb-20">
                  <img src="/images/assets/img_07.jpg" alt="" className="m-auto" />
                </div>
                <a href="#" className="name text-md fw-500 text-dark">Elizabeth Foster</a>
                <div className="post">UI/UX Designer</div>
              </div>
              {/* /.card-style-three */}
            </div>
            {/* /.item */}
            <div className="item">
              <div className="card-style-three text-center">
                <div className="img-meta mb-40 lg-mb-20">
                  <img src="/images/assets/img_08.jpg" alt="" className="m-auto" />
                </div>
                <a href="#" className="name text-md fw-500 text-dark">Rashed Ka</a>
                <div className="post">Marketing Expert</div>
              </div>
              {/* /.card-style-three */}
            </div>
            {/* /.item */}
            <div className="item">
              <div className="card-style-three text-center">
                <div className="img-meta mb-40 lg-mb-20">
                  <img src="/images/assets/img_07.jpg" alt="" className="m-auto" />
                </div>
                <a href="#" className="name text-md fw-500 text-dark">Elizabeth Foster</a>
                <div className="post">UI/UX Designer</div>
              </div>
              {/* /.card-style-three */}
            </div>
            {/* /.item */}
          </div>
          <ul className="slider-arrows slick-arrow-one d-flex justify-content-center style-none sm-mt-30">
            <li className="prev_a slick-arrow"><i className="bi bi-arrow-left"></i></li>
            <li className="next_a slick-arrow"><i className="bi bi-arrow-right"></i></li>
          </ul>
        </div>
      </section>
      {/* /.expert-section-one */}

      {/* FeedBack Section One */}
      <section className="feedback-section-one pt-180 xl-pt-150 lg-pt-100">
        <div className="container position-relative">
          <div className="row">
            <div className="col-lg-5 col-md-6">
              <div className="title-one text-center text-md-start mb-65 md-mb-50">
                <h2>Trusted by leading startups.</h2>
              </div>
            </div>
          </div>

          <div className="row feedback-slider-one">
            <div className="item">
              <div className="feedback-block-one">
                <div className="logo">
                  <img src="/images/logo/media_01.png" alt="" />
                </div>
                <blockquote className="fw-500 mt-50 md-mt-30 mb-50 md-mb-30">“Seattle opera simplifies Performance planning with jobi eSignature.”</blockquote>
                <div className="name text-dark"><span className="fw-500">Rashed kabir,</span> Lead Designer</div>
                <div className="review pt-40 md-pt-20 mt-40 md-mt-30 d-flex justify-content-between align-items-center">
                  <div className="text-md fw-500 text-dark">4.5 Excellent</div>
                  <ul className="style-none d-flex">
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star"></i></a></li>
                  </ul>
                </div>
              </div>
              {/* /.feedback-block-one */}
            </div>
            <div className="item">
              <div className="feedback-block-one">
                <div className="logo">
                  <img src="/images/logo/media_02.png" alt="" />
                </div>
                <blockquote className="fw-500 mt-50 md-mt-30 mb-50 md-mb-30">“How DocuSign CLM helps Celonis scale its global business.”</blockquote>
                <div className="name text-dark"><span className="fw-500">Mark Joge,</span> Marketing Chief</div>
                <div className="review pt-40 md-pt-20 mt-40 md-mt-30 d-flex justify-content-between align-items-center">
                  <div className="text-md fw-500 text-dark">4.8 Awesome</div>
                  <ul className="style-none d-flex">
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                  </ul>
                </div>
              </div>
              {/* /.feedback-block-one */}
            </div>
            <div className="item">
              <div className="feedback-block-one">
                <div className="logo">
                  <img src="/images/logo/media_01.png" alt="" />
                </div>
                <blockquote className="fw-500 mt-50 md-mt-30 mb-50 md-mb-30">“Seattle opera simplifies Performance planning with jobi eSignature.”</blockquote>
                <div className="name text-dark"><span className="fw-500">Rashed kabir,</span> Lead Designer</div>
                <div className="review pt-40 md-pt-20 mt-40 md-mt-30 d-flex justify-content-between align-items-center">
                  <div className="text-md fw-500 text-dark">4.5 Excellent</div>
                  <ul className="style-none d-flex">
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star-fill"></i></a></li>
                    <li><a href="#"><i className="bi bi-star"></i></a></li>
                  </ul>
                </div>
              </div>
              {/* /.feedback-block-one */}
            </div>
          </div>
          <ul className="slider-arrows slick-arrow-one d-flex justify-content-center style-none sm-mt-30">
            <li className="prev_b slick-arrow"><i className="bi bi-arrow-left"></i></li>
            <li className="next_b slick-arrow"><i className="bi bi-arrow-right"></i></li>
          </ul>

          <div className="partner-logos pt-150 xl-pt-120 md-pt-80 sm-pt-40 pb-80 md-pb-40">
            <div className="partner-slider">
              <div className="item">
                <div className="logo d-flex align-items-center"><img src="/images/logo/media_03.png" alt="" /></div>
              </div>
              <div className="item">
                <div className="logo d-flex align-items-center"><img src="/images/logo/media_04.png" alt="" /></div>
              </div>
              <div className="item">
                <div className="logo d-flex align-items-center"><img src="/images/logo/media_05.png" alt="" /></div>
              </div>
              <div className="item">
                <div className="logo d-flex align-items-center"><img src="/images/logo/media_06.png" alt="" /></div>
              </div>
              <div className="item">
                <div className="logo d-flex align-items-center"><img src="/images/logo/media_07.png" alt="" /></div>
              </div>
              <div className="item">
                <div className="logo d-flex align-items-center"><img src="/images/logo/media_08.png" alt="" /></div>
              </div>
              <div className="item">
                <div className="logo d-flex align-items-center"><img src="/images/logo/media_05.png" alt="" /></div>
              </div>
            </div>
          </div>
          {/* /.partner-logos */}
        </div>
      </section>
      {/* /.feedback-section-one */}

      {/* Text Feature Two */}
      <section className="text-feature-two position-relative pt-180 xl-pt-150 lg-pt-100 pb-180 xl-pb-150 lg-pb-120">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5 order-lg-last">
              <div className="wow fadeInRight">
                <div className="title-one">
                  <div className="sub-title">TOP BRAND</div>
                  <h2>Collaboration with Top Brands.</h2>
                </div>
                <p className="text-lg mt-40 lg-mt-20 mb-40 lg-mb-30">We collaborate with a number of top tier companies on imagining the future of work, have a look.</p>
                <Link to="/about-us" className="btn-nine tran3s d-flex align-items-center">
                  <span className="fw-500 me-2">Learn More</span>
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>
            <div className="col-lg-7 order-lg-first">
              <div className="big-circle rounded-circle position-relative d-flex align-items-center justify-content-center ms-lg-5 wow fadeInLeft">
                <div className="inner-circle rounded-circle d-flex align-items-center justify-content-center">
                  <img src="/images/logo/logo_02.png" alt="" className="lazy-img" />
                </div>
                {/* /.inner-circle */}
                <div className="brand-icon icon_01 rounded-circle d-flex align-items-center justify-content-center">
                  <img src="/images/logo/media_09.png" alt="" className="lazy-img" />
                </div>
                <div className="brand-icon icon_02 rounded-circle d-flex align-items-center justify-content-center">
                  <img src="/images/logo/media_10.png" alt="" className="lazy-img" />
                </div>
                <div className="brand-icon icon_03 rounded-circle d-flex align-items-center justify-content-center">
                  <img src="/images/logo/media_11.png" alt="" className="lazy-img" />
                </div>
                <div className="brand-icon icon_04 rounded-circle d-flex align-items-center justify-content-center">
                  <img src="/images/logo/media_12.png" alt="" className="lazy-img" />
                </div>
                <div className="brand-icon icon_05 rounded-circle d-flex align-items-center justify-content-center">
                  <img src="/images/logo/media_13.png" alt="" className="lazy-img" />
                </div>
                <img src="/images/shape/shape_10.svg" alt="" className="lazy-img shapes shape_01" />
              </div>
              {/* /.big-circle */}
            </div>
          </div>
        </div>
      </section>
      {/* /.text-feature-two */}

      {/* Blog Section One */}
      <section className="blog-section-one">
        <div className="container">
          <div className="position-relative">
            <div className="title-one mb-30 lg-mb-10">
              <h2>Jobi Guides</h2>
            </div>

            <div className="row gx-xxl-5">
              <div className="col-lg-4 col-md-6">
                <article className="blog-meta-one mt-35 wow fadeInUp">
                  <figure className="post-img m0">
                    <Link to="/blog-details" className="w-100 d-block"><img src="/images/blog/blog_img_01.jpg" alt="" className="lazy-img w-100 tran4s" /></Link>
                  </figure>
                  <div className="post-data mt-30 lg-mt-20">
                    <ul className="tags style-none d-flex">
                      <li><a href="#">Developer</a></li>
                      <li><a href="#">Code</a></li>
                    </ul>
                    <Link to="/blog-details" className="mt-10 mb-10"><h4 className="tran3s blog-title">Print, publishing qui visual layout mockups.</h4></Link>
                    <div className="author">By <a href="#" className="text-dark fw-500">Rashed Kabir</a></div>
                  </div>
                </article>
                {/* /.blog-meta-one */}
              </div>
              <div className="col-lg-4 col-md-6">
                <article className="blog-meta-one mt-35 wow fadeInUp" data-wow-delay="0.1s">
                  <figure className="post-img m0">
                    <Link to="/blog-details" className="w-100 d-block"><img src="/images/blog/blog_img_02.jpg" alt="" className="lazy-img w-100 tran4s" /></Link>
                  </figure>
                  <div className="post-data mt-30 lg-mt-20">
                    <ul className="tags style-none d-flex">
                      <li><a href="#">Design</a></li>
                      <li><a href="#">Art</a></li>
                    </ul>
                    <Link to="/blog-details" className="mt-10 mb-10"><h4 className="tran3s blog-title">Designer’s checklist for every UX/UI project.</h4></Link>
                    <div className="author">By <a href="#" className="text-dark fw-500">Julie Margot</a></div>
                  </div>
                </article>
                {/* /.blog-meta-one */}
              </div>
              <div className="col-lg-4 col-md-6 d-none d-lg-block">
                <article className="blog-meta-one mt-35 wow fadeInUp" data-wow-delay="0.19s">
                  <figure className="post-img m0">
                    <Link to="/blog-details" className="w-100 d-block"><img src="/images/blog/blog_img_03.jpg" alt="" className="lazy-img w-100 tran4s" /></Link>
                  </figure>
                  <div className="post-data mt-30 lg-mt-20">
                    <ul className="tags style-none d-flex">
                      <li><a href="#">Solution</a></li>
                      <li><a href="#">Work</a></li>
                    </ul>
                    <Link to="/blog-details" className="mt-10 mb-10"><h4 className="tran3s blog-title">Make more productive work flow in few steps.</h4></Link>
                    <div className="author">By <a href="#" className="text-dark fw-500">Jubayer Al Hasan</a></div>
                  </div>
                </article>
                {/* /.blog-meta-one */}
              </div>
            </div>

            <div className="text-center explore-btn sm-mt-30"><Link to="/blog-v1" className="btn-one">Explore More</Link></div>
          </div>
        </div>
      </section>
      {/* /.blog-section-one */}

      {/* Fancy Banner One */}
      <section className="fancy-banner-one mt-150 xl-mt-120 lg-mt-100">
        <div className="container">
          <div className="bg-wrapper position-relative ps-4 pe-4 pt-55 wow fadeInUp">
            <div className="row">
              <div className="col-xxl-11 m-auto">
                <div className="row">
                  <div className="col-xl-5 col-lg-6 order-lg-last">
                    <div className="text-wrapper">
                      <div className="title-two">
                        <h2 className="text-white">Get your <br /> <span>Matched Jobs</span> in a few minutes.</h2>
                      </div>
                      <p className="text-md mt-25 lg-mt-20 mb-45 lg-mb-30">Find your dream job & earn from world leading brands. Upload your CV now.</p>
                      <form action="#" className="upload-btn position-relative d-flex align-items-center justify-content-center">
                        <img src="/images/icon/icon_11.svg" alt="" className="lazy-img" /> <span className="fw-500 ms-2 text-dark">Upload your CV</span>
                        <input type="file" id="uploadCV" name="uploadCV" onClick={handleUploadClick} />
                      </form>
                    </div>
                  </div>
                  <div className="col-xl-7 col-lg-6 order-lg-first">
                    <div className="img-meta md-mt-20 position-relative">
                      <img src="/images/assets/img_09.png" alt="" className="lazy-img m-auto" />
                      <img src="/images/shape/shape_12.svg" alt="" className="lazy-img shapes shape_01" />
                      <img src="/images/shape/shape_13.svg" alt="" className="lazy-img shapes shape_02" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <img src="/images/shape/shape_14.svg" alt="" className="lazy-img shapes shape_03" />
          </div>
        </div>
        {/* /.bg-wrapper */}
      </section>
      {/* /.fancy-banner-one */}

      {/* Job Portal Intro */}
      <section className="job-portal-intro">
        <div className="container">
          <div className="wrapper bottom-border pt-100 lg-pt-80 md-pt-50 pb-65 md-pb-50">
            <div className="row align-items-center">
              <div className="col-lg-7">
                <div className="text-center text-lg-start">
                  <h2>Most complete job portal.</h2>
                  <p className="text-md m0 md-pb-20">Signup and start find your job or talents.</p>
                </div>
              </div>
              <div className="col-lg-5">
                <ul className="btn-group style-none d-flex flex-wrap justify-content-center justify-content-lg-end">
                  <li className="me-2"><a href="#" className="btn-three" onClick={handleAuthClick}>Find a Job</a></li>
                  <li className="ms-2"><Link to="/signup" className="btn-four" onClick={handleAuthClick}>Post a job</Link></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* /.job-portal-intro */}
    </>
  );
};

export default Home;
