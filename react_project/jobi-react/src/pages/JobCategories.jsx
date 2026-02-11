import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const BASE_URL = "http://localhost:5183";

// Smart mapping for icons, colors and groups based on keywords - GREEN THEME
const getCategoryStyle = (name) => {
  const lowerName = name.toLowerCase();
  
  if (lowerName.includes('developer') || lowerName.includes('software') || lowerName.includes('engineer')) {
    return { icon: 'bi-code-slash', color: '#005500', bg: 'rgba(0, 85, 0, 0.1)', group: 'Technology & Development' };
  }
  if (lowerName.includes('design') || lowerName.includes('ui') || lowerName.includes('ux') || lowerName.includes('art')) {
    return { icon: 'bi-palette', color: '#2E8B57', bg: 'rgba(46, 139, 87, 0.1)', group: 'Creative & Design' }; // SeaGreen
  }
  if (lowerName.includes('market') || lowerName.includes('sales') || lowerName.includes('business')) {
    return { icon: 'bi-graph-up-arrow', color: '#3CB371', bg: 'rgba(60, 179, 113, 0.1)', group: 'Business & Marketing' }; // MediumSeaGreen
  }
  if (lowerName.includes('data') || lowerName.includes('analyst')) {
    return { icon: 'bi-bar-chart-fill', color: '#228B22', bg: 'rgba(34, 139, 34, 0.1)', group: 'Data & Analytics' }; // ForestGreen
  }
  if (lowerName.includes('manager') || lowerName.includes('lead')) {
    return { icon: 'bi-people-fill', color: '#006400', bg: 'rgba(0, 100, 0, 0.1)', group: 'Management' }; // DarkGreen
  }
  if (lowerName.includes('support') || lowerName.includes('help')) {
    return { icon: 'bi-headset', color: '#66CDAA', bg: 'rgba(102, 205, 170, 0.1)', group: 'Support' }; // MediumAquamarine
  }
  
  // Default
  return { icon: 'bi-briefcase', color: '#556B2F', bg: 'rgba(85, 107, 47, 0.1)', group: 'Other Opportunities' }; // DarkOliveGreen
};

const JobCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [groupedCategories, setGroupedCategories] = useState({});

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch(`${BASE_URL}/Categories?page=1&take=100`);
        if (response.ok) {
          const data = await response.json();
          setCategories(data);
          
          // Group categories
          const groups = {};
          data.forEach(cat => {
            const style = getCategoryStyle(cat.name);
            if (!groups[style.group]) {
              groups[style.group] = [];
            }
            groups[style.group].push({ ...cat, style });
          });
          setGroupedCategories(groups);
        } else {
          console.error("Failed to fetch categories");
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div className="main-page-wrapper">
      
      {/* Inner Banner */}
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">Job Categories</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">Find the job that fits your life</p>
              </div>
            </div>
          </div>
        </div>
        <img src="images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>

      {/* Category Grid */}
      <section className="category-section-one pt-120 lg-pt-80 pb-90 lg-pb-60 position-relative" style={{background: '#fcfefc'}}>
        {/* Background Decorative Elements */}
        <div style={{
           position: 'absolute',
           top: '20%',
           right: '0',
           width: '300px',
           height: '300px',
           background: 'radial-gradient(circle, rgba(46, 139, 87, 0.03) 0%, rgba(255,255,255,0) 70%)',
           pointerEvents: 'none',
           zIndex: 0
        }}></div>
        <div style={{
           position: 'absolute',
           bottom: '10%',
           left: '0',
           width: '400px',
           height: '400px',
           background: 'radial-gradient(circle, rgba(60, 179, 113, 0.03) 0%, rgba(255,255,255,0) 70%)',
           pointerEvents: 'none',
           zIndex: 0
        }}></div>

        <div className="container-fluid position-relative" style={{maxWidth: '1800px', zIndex: 1}}>
          {loading ? (
            <div className="text-center">
              <div className="spinner-border text-success" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            Object.keys(groupedCategories).length > 0 ? (
              Object.entries(groupedCategories).map(([groupName, groupItems]) => (
                <div key={groupName} className="mb-60 px-xxl-5 px-xl-4">
                  <div className="d-flex align-items-center mb-4">
                    <h3 className="fw-bold text-dark m-0">{groupName}</h3>
                    <div className="line ms-3 flex-fill" style={{height: '2px', background: '#f0f0f0'}}></div>
                  </div>
                  <div className="row">
                    {groupItems.map((item) => (
                      <div key={item.id} className="col-xl-2 col-lg-3 col-md-4 col-sm-6 mb-30">
                        <Link 
                            to={`/job-grid-v3?categoryId=${item.id}`} 
                            className="card-style-three d-block text-center p-4 rounded-3 bg-white tran3s shadow-sm h-100 position-relative overflow-hidden group-card"
                            onMouseEnter={(e) => {
                               e.currentTarget.style.borderColor = item.style.color;
                               e.currentTarget.style.transform = 'translateY(-5px)';
                               e.currentTarget.classList.add('shadow');
                               e.currentTarget.querySelector('.view-jobs').style.color = item.style.color;
                               e.currentTarget.querySelector('.icon').style.backgroundColor = item.style.color;
                               e.currentTarget.querySelector('.category-title').style.color = item.style.color;
                               e.currentTarget.querySelector('.title-underline').style.width = '100%';
                               // Check if image exists, if so, no need to change icon color
                               const icon = e.currentTarget.querySelector('.icon i');
                               if(icon) {
                                  icon.classList.remove(`text-[${item.style.color}]`);
                                  icon.classList.add('text-white');
                                  icon.style.color = '#fff';
                               }
                            }}
                            onMouseLeave={(e) => {
                               e.currentTarget.style.borderColor = 'rgba(0, 85, 0, 0.15)'; // Back to soft green border
                               e.currentTarget.style.transform = 'translateY(0)';
                               e.currentTarget.classList.remove('shadow');
                               e.currentTarget.querySelector('.view-jobs').style.color = '#6c757d';
                               e.currentTarget.querySelector('.icon').style.backgroundColor = item.style.bg;
                               e.currentTarget.querySelector('.category-title').style.color = '#212529';
                               e.currentTarget.querySelector('.title-underline').style.width = '24px';
                               const icon = e.currentTarget.querySelector('.icon i');
                               if(icon) {
                                  icon.style.color = item.style.color;
                               }
                            }}
                            style={{ 
                              transition: 'all 0.3s ease',
                              border: '1px solid rgba(0, 85, 0, 0.15)' // Permanent soft green border
                            }}
                          >
                          <div 
                            className="icon d-flex align-items-center justify-content-center rounded-circle m-auto mb-4 tran3s" 
                            style={{width: '70px', height: '70px', backgroundColor: item.style.bg}}
                          >
                             {item.image ? (
                               <img 
                                 src={`${BASE_URL}/assets/images/jobCategories/${item.image}`} 
                                 alt={item.name} 
                                 style={{width: '40px', height: '40px', objectFit: 'contain'}} 
                                 onError={(e) => {
                                   e.target.style.display = 'none';
                                   e.target.nextSibling.style.display = 'block';
                                 }}
                               />
                             ) : null}
                             <i 
                               className={`bi ${item.style.icon} fs-3 tran3s`} 
                               style={{
                                 color: item.style.color,
                                 display: item.image ? 'none' : 'block'
                               }}
                             ></i>
                          </div>
                          <div className="fw-bold text-dark fs-5 mb-2 position-relative d-inline-block category-title" style={{fontFamily: "'Poppins', sans-serif", minHeight: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                            {item.name}
                            <div className="title-underline" style={{
                              content: "''",
                              display: "block",
                              width: "24px",
                              height: "3px",
                              background: item.style.color,
                              borderRadius: "2px",
                              marginTop: "6px",
                              margin: "6px auto 0",
                              transition: "all 0.3s ease",
                              position: 'absolute',
                              bottom: '0',
                              left: '0',
                              right: '0'
                            }}></div>
                          </div>
                          
                          <div className="d-flex justify-content-center w-100">
                            {item.jobCount > 0 ? (
                               <div className="job-count text-muted d-flex align-items-center justify-content-center" style={{fontSize: '14px', height: '26px'}}>{item.jobCount} Jobs Available</div>
                            ) : (
                               <div className="job-count fw-500 d-inline-flex align-items-center" style={{fontSize: '12px', color: item.style.color, background: item.style.bg, padding: '0 12px', borderRadius: '20px', letterSpacing: '0.5px', height: '26px'}}>Coming Soon</div>
                            )}
                          </div>
                          
                          <div className="mt-4 pt-3 border-top d-flex justify-content-center">
                              <span className="view-jobs fw-500 d-flex align-items-center tran3s" style={{fontSize: '14px', color: '#6c757d'}}>
                                View Jobs <i className="bi bi-arrow-right ms-2"></i>
                              </span>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <p>No categories found.</p>
              </div>
            )
          )}
        </div>
      </section>

    </div>
  );
};

export default JobCategories;
