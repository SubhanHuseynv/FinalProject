import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const BASE_URL = "http://localhost:5183";

const JobDetailsV1 = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const relatedJobsRef = React.useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - relatedJobsRef.current.offsetLeft);
    setScrollLeft(relatedJobsRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - relatedJobsRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Scroll-fast
    relatedJobsRef.current.scrollLeft = scrollLeft - walk;
  };

  const scrollLeftBtn = () => {
    if (relatedJobsRef.current) {
      relatedJobsRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRightBtn = () => {
    if (relatedJobsRef.current) {
      relatedJobsRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Force scroll to top when component mounts or ID changes
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }

    const fetchJobDetails = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Jobs/${id}`);
        if (response.ok) {
          const data = await response.json();
          setJob(data);
        } else {
          console.error("Failed to fetch job details");
        }
      } catch (error) {
        console.error("Error fetching job details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      // Use setTimeout to ensure scroll happens after layout updates/restoration
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
      }, 100);
      fetchJobDetails();
    }
  }, [id]);

  useEffect(() => {
    const fetchRelatedJobs = async () => {
      if (!job || !job.category) return;

      try {
        const response = await fetch(`${BASE_URL}/Jobs?page=1&take=50`);
        if (response.ok) {
          const data = await response.json();
          let allJobs = [];
          if (Array.isArray(data)) {
            allJobs = data;
          } else if (data && data.items) {
            allJobs = data.items;
          }

          const filtered = allJobs.filter(
            (j) => j.categoryName === job.category && j.id !== job.id
          );
          
          setRelatedJobs(filtered);
        }
      } catch (error) {
        console.error("Error fetching related jobs:", error);
      }
    };

    fetchRelatedJobs();
  }, [job]);

  const handleApplyClick = (e) => {
    e.preventDefault();
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    
    if (!isAuthenticated) {
      if (typeof window !== 'undefined' && window.bootstrap && window.bootstrap.Modal) {
        const loginEl = document.getElementById('loginModal');
        if (loginEl) {
          const modal = window.bootstrap.Modal.getOrCreateInstance(loginEl);
          modal.show();
        }
      } else {
        console.error("Bootstrap modal is not available");
      }
    } else {
      // Logic for authenticated users (e.g., submit application)
      alert("Application submitted! (Mock action)");
    }
  };

  if (loading) {
    return <div className="container pt-100 pb-100 text-center"><h2>Loading...</h2></div>;
  }

  if (!job) {
    return <div className="container pt-100 pb-100 text-center"><h2>Job not found</h2></div>;
  }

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
                  <h2 className="text-white" style={{ wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-all' }}>{job.name}</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">
                  {job.jobType} position in {job.city}, {job.country}
                </p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>
      {/* /.inner-banner-one */}

      {/* =============================================
            Job Details
        ============================================== */}
      <section className="job-details pt-100 lg-pt-80 pb-130 lg-pb-80">
        <div className="container-fluid" style={{ maxWidth: '1800px' }}>
          <div className="row ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
            <div className="col-xxl-9 col-xl-8">
              <div className="details-post-data me-xxl-5 pe-xxl-4">
                <h3 className="post-title" style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>
                  <span className="d-block fs-6 fw-normal text-muted mb-2">
                     Created at: {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : "Recently"}
                  </span>
                  {job.name}
                </h3>
                
                <div className="post-block border-style mt-50 lg-mt-30">
                  <div className="d-flex align-items-center">
                    <div className="block-numb text-center fw-500 text-white rounded-circle me-2">1</div>
                    <h4 className="block-title">Overview</h4>
                  </div>
                  <p style={{ wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-all' }}>{job.description}</p>
                </div>

                {job.responsibilities && job.responsibilities.length > 0 && (
                  <div className="post-block border-style mt-40 lg-mt-30">
                    <div className="d-flex align-items-center">
                      <div className="block-numb text-center fw-500 text-white rounded-circle me-2">2</div>
                      <h4 className="block-title">Responsibilities</h4>
                    </div>
                    <ul className="list-type-two style-none mb-15">
                      {job.responsibilities.map((res, index) => (
                        <li key={index} style={{ wordWrap: 'break-word', overflowWrap: 'break-word' }}>{res}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {job.requiredSkills && job.requiredSkills.length > 0 && (
                  <div className="post-block border-style mt-40 lg-mt-30">
                    <div className="d-flex align-items-center">
                      <div className="block-numb text-center fw-500 text-white rounded-circle me-2">3</div>
                      <h4 className="block-title">Required Skills:</h4>
                    </div>
                    <ul className="list-type-two style-none mb-15">
                      {job.requiredSkills.map((skill, index) => (
                        <li key={index} style={{ wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-all' }}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {job.benefits && job.benefits.length > 0 && (
                  <div className="post-block border-style mt-40 lg-mt-30">
                    <div className="d-flex align-items-center">
                      <div className="block-numb text-center fw-500 text-white rounded-circle me-2">4</div>
                      <h4 className="block-title">Benefits:</h4>
                    </div>
                    <ul className="list-type-two style-none mb-15">
                      {job.benefits.map((benefit, index) => (
                        <li key={index} style={{ wordWrap: 'break-word', overflowWrap: 'break-word', wordBreak: 'break-all' }}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
              {/* /.details-post-data */}
            </div>

            <div className="col-xxl-3 col-xl-4">
              <div className="job-company-info ms-xl-5 ms-xxl-0 lg-mt-50">
                <img src="/images/logo/media_37.png" alt="" className="m-auto logo" />
                <div className="text-md text-dark text-center mt-15 mb-20" style={{ fontSize: '22px' }}>{job.employerName || "Unknown"}</div>
                <a href="#" className="website-btn tran3s" style={{ fontSize: '16px' }}>Visit website</a>

                <div className="border-top mt-40 pt-40">
                  <ul className="job-meta-data row style-none">
                    <li className="col-xl-7 col-md-4 col-sm-6">
                      <span style={{ fontSize: '16px' }}>Salary</span>
                      <div style={{ fontSize: '18px' }}>${job.minSalary}-${job.maxSalary}/{job.range}</div>
                    </li>
                    <li className="col-xl-5 col-md-4 col-sm-6">
                      <span style={{ fontSize: '16px' }}>Expertise</span>
                      <div style={{ fontSize: '18px' }}>{job.expertise}</div>
                    </li>
                    <li className="col-xl-7 col-md-4 col-sm-6">
                      <span style={{ fontSize: '16px' }}>Location</span>
                      <div style={{ fontSize: '18px' }}>{job.country}, {job.city}</div>
                    </li>
                    <li className="col-xl-5 col-md-4 col-sm-6">
                      <span style={{ fontSize: '16px' }}>Job Type</span>
                      <div style={{ fontSize: '18px' }}>{job.jobType}</div>
                    </li>
                    <li className="col-xl-7 col-md-4 col-sm-6">
                      <span style={{ fontSize: '16px' }}>Experience</span>
                      <div style={{ fontSize: '18px' }}>{job.experienceDemand} Years</div>
                    </li>
                    <li className="col-xl-5 col-md-4 col-sm-6">
                      <span style={{ fontSize: '16px' }}>Category</span>
                      <div style={{ fontSize: '18px' }}>{job.category}</div>
                    </li>
                  </ul>
                  <div className="job-tags d-flex flex-wrap pt-15">
                    {job.getSkills && job.getSkills.length > 0 ? (
                      job.getSkills.map((skill) => (
                        <a href="#" key={skill.id} style={{ fontSize: '16px' }}>{skill.name}</a>
                      ))
                    ) : (
                      job.requiredSkills && job.requiredSkills.slice(0, 5).map((skill, index) => (
                         <a href="#" key={index} style={{ fontSize: '16px' }}>{skill}</a>
                      ))
                    )}
                  </div>
                  <a href="#" className="btn-one w-100 mt-25" onClick={handleApplyClick} style={{ fontSize: '18px' }}>Apply Now</a>
                </div>
              </div>
              {/* /.job-company-info */}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
            Related Job Section
        ===================================================== */}
      {relatedJobs.length > 0 && (
        <section className="job-listing-three pt-100 lg-pt-80 pb-130 lg-pb-80" style={{ backgroundColor: '#f0fdf4' }}>
          <div className="container-fluid" style={{ maxWidth: '1800px' }}>
            <div className="d-flex justify-content-between align-items-center mb-50 lg-mb-20 ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4">
              <div className="title-one">
                <h2 className="fw-600" style={{ color: '#244034' }}>Related Jobs</h2>
              </div>
              <div className="slider-arrows d-flex gap-2">
                <button 
                  onClick={scrollLeftBtn}
                  className="rounded-circle d-flex align-items-center justify-content-center border-0 tran3s"
                  style={{ width: '40px', height: '40px', background: 'rgba(36, 64, 52, 0.1)', color: '#244034' }}
                >
                  <i className="bi bi-chevron-left"></i>
                </button>
                <button 
                  onClick={scrollRightBtn}
                  className="rounded-circle d-flex align-items-center justify-content-center border-0 tran3s"
                  style={{ width: '40px', height: '40px', background: 'rgba(36, 64, 52, 0.1)', color: '#244034' }}
                >
                  <i className="bi bi-chevron-right"></i>
                </button>
              </div>
            </div>
            
            <div 
              className="row flex-nowrap overflow-auto pb-4 ps-xxl-5 ps-xl-4 pe-xxl-5 pe-xl-4" 
              ref={relatedJobsRef}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              style={{ 
                scrollBehavior: 'smooth', 
                overflowX: 'auto', 
                msOverflowStyle: 'none', 
                scrollbarWidth: 'none',
                cursor: isDragging ? 'grabbing' : 'grab',
                userSelect: 'none' 
              }}
            >
              {relatedJobs.map((relatedJob) => (
                <div 
                  className="col-xxl-3 col-xl-4 col-lg-4 col-md-6 mb-30 flex-shrink-0" 
                  key={relatedJob.id}
                  onMouseEnter={(e) => {
                    const card = e.currentTarget.querySelector('.job-list-two');
                    if (card) {
                      card.style.borderColor = '#005500';
                      card.style.boxShadow = '0 0 15px rgba(0, 85, 0, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    const card = e.currentTarget.querySelector('.job-list-two');
                    if (card) {
                      card.style.borderColor = 'transparent'; // Or original border color if any
                      card.style.boxShadow = 'none';
                    }
                  }}
                >
                  <div className="job-list-two position-relative" style={{ transition: 'all 0.3s ease', border: '1px solid transparent' }}>
                    <Link to={`/job-details-v1/${relatedJob.id}`} className="logo">
                      <img src="/images/logo/media_22.png" alt="" className="m-auto" />
                    </Link>
                    <div style={{ marginBottom: '10px' }}>
                      <Link to={`/job-details-v1/${relatedJob.id}`} className="job-duration fw-500 me-2" style={{ 
                        color: '#005500', 
                        background: 'rgba(0, 85, 0, 0.05)', 
                        padding: '5px 15px', 
                        borderRadius: '30px', 
                        fontSize: '16px', 
                        display: 'inline-block' 
                      }}>
                        {relatedJob.expertise}
                      </Link>
                      <Link to={`/job-details-v1/${relatedJob.id}`} className="job-duration fw-500" style={{ 
                         color: '#ff0000', 
                         background: 'rgba(255, 0, 0, 0.05)', 
                         padding: '5px 15px', 
                         borderRadius: '30px', 
                         fontSize: '16px', 
                         display: 'inline-block' 
                       }}>
                         {relatedJob.jobType}
                       </Link>
                    </div>
                    <div>
                      <Link 
                        to={`/job-details-v1/${relatedJob.id}`} 
                        className="title fw-500 tran3s"
                        style={{ 
                          color: '#000', 
                          fontSize: '34px',
                          display: '-webkit-box',
                          WebkitLineClamp: '2',
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                        onMouseEnter={(e) => e.target.style.color = '#005500'}
                        onMouseLeave={(e) => e.target.style.color = '#000'}
                      >
                        {relatedJob.name}
                      </Link>
                    </div>
                    <div className="job-salary" style={{ fontSize: '18px' }}>
                      <span className="fw-500 text-dark" style={{ fontSize: '20px' }}>
                        ${relatedJob.minSalary}-${relatedJob.maxSalary}
                      </span> / {relatedJob.range}
                    </div>
                    <div className="d-flex align-items-center justify-content-between mt-auto">
                      <div className="job-location" style={{ fontSize: '18px' }}>
                        <Link to={`/job-details-v1/${relatedJob.id}`}>
                          {relatedJob.country}, {relatedJob.city}
                        </Link>
                      </div>
                      <Link to={`/job-details-v1/${relatedJob.id}`} className="apply-btn text-center tran3s" style={{ fontSize: '16px' }}>
                        APPLY
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default JobDetailsV1;
