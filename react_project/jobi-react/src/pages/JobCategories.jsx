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
      {/* Inner Banner - PC tutumlu genişlik */}
      <div className="inner-banner-one position-relative">
        <div className="container-fluid px-xxl-5 px-xl-4" style={{ maxWidth: '1600px', margin: '0 auto' }}>
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-7 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white mb-3" style={{ letterSpacing: '-0.02em', fontWeight: 700 }}>Job Categories</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20 mb-0" style={{ opacity: 0.95, maxWidth: '420px', margin: '0 auto' }}>
                  Browse by field and find the right opportunity for you
                </p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>

      {/* Category Grid */}
      <section
        className="position-relative pt-100 lg-pt-70 pb-100 lg-pb-70"
        style={{
          background: 'linear-gradient(180deg, #f8fdf9 0%, #f0faf4 35%, #fcfefc 100%)',
          minHeight: loading ? '320px' : undefined,
        }}
      >
        {/* Subtle background accents */}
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

        <div className="container-fluid position-relative px-xxl-5 px-xl-4" style={{ maxWidth: '1600px', margin: '0 auto', zIndex: 1 }}>
          {loading ? (
            <div className="text-center py-5">
              <div
                className="spinner-border"
                role="status"
                style={{ width: '2.5rem', height: '2.5rem', color: '#059669', borderWidth: '3px' }}
              >
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted mt-3 mb-0" style={{ fontSize: '15px' }}>Loading categories...</p>
            </div>
          ) : Object.keys(groupedCategories).length > 0 ? (
            <>
              {/* Section intro */}
              <div className="text-center mb-55 lg-mb-40">
                <h3 className="fw-bold text-dark mb-2" style={{ fontSize: '40px', color: '#134e4a', letterSpacing: '-0.01em' }}>
                  Explore by category
                </h3>
                <p className="text-muted mb-0" style={{ fontSize: '15px', maxWidth: '520px', margin: '0 auto' }}>
                  Select a category to see matching job listings
                </p>
              </div>

              {Object.entries(groupedCategories).map(([groupName, groupItems]) => (
                <div key={groupName} className="mb-55 lg-mb-45">
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div
                      className="rounded-2 d-flex align-items-center justify-content-center"
                      style={{ width: '40px', height: '40px', background: 'linear-gradient(145deg, #d1fae5 0%, #a7f3d0 100%)', color: '#047857' }}
                    >
                      <i className="bi bi-folder2-open fs-5" />
                    </div>
                    <h4 className="fw-bold text-dark m-0" style={{ fontSize: '22.4px', color: '#0f766e' }}>
                      {groupName}
                    </h4>
                    <div
                      className="flex-grow-1"
                      style={{ height: '2px', background: 'linear-gradient(90deg, rgba(16, 185, 129, 0.2) 0%, transparent 100%)', borderRadius: 1 }}
                    />
                  </div>
                  <div className="row g-4">
                    {groupItems.map((item) => {
                      const hasJobs = item.jobCount > 0;
                      const cardStyle = {
                        padding: '28px 20px',
                        background: '#fff',
                        border: '1px solid rgba(16, 185, 129, 0.18)',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.06)',
                        transition: 'transform 0.25s ease, box-shadow 0.25s ease, border-color 0.2s ease',
                      };
                      const cardContent = (
                        <>
                          <div
                            className="icon-wrap d-flex align-items-center justify-content-center rounded-circle m-auto mb-3 tran3s overflow-hidden"
                            style={{ width: '64px', height: '64px', backgroundColor: item.style.bg }}
                          >
                            {item.image ? (
                              <img
                                src={`${BASE_URL}/assets/images/jobCategories/${item.image}`}
                                alt={item.name}
                                className="category-card-img"
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'cover',
                                  objectPosition: 'center',
                                  borderRadius: '50%',
                                }}
                                onError={(e) => {
                                  e.target.style.display = 'none';
                                  if (e.target.nextSibling) e.target.nextSibling.style.display = 'block';
                                }}
                              />
                            ) : null}
                            <i
                              className={`bi ${item.style.icon} tran3s`}
                              style={{
                                color: item.style.color,
                                fontSize: '1.5rem',
                                display: item.image ? 'none' : 'block',
                              }}
                            />
                          </div>
                          <div
                            className="category-title fw-bold position-relative d-inline-block mb-2 tran3s"
                            style={{
                              fontFamily: "'Poppins', sans-serif",
                              fontSize: '30.8px',
                              minHeight: '2.6em',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              color: '#111827',
                            }}
                          >
                            {item.name}
                            <span
                              className="title-underline d-block tran3s"
                              style={{
                                width: '32px',
                                height: '3px',
                                background: item.style.color,
                                borderRadius: '2px',
                                margin: '8px auto 0',
                                transition: 'width 0.25s ease',
                              }}
                            />
                          </div>
                          <div className="d-flex justify-content-center mb-3">
                            {hasJobs ? (
                              <span className="text-muted" style={{ fontSize: '16px' }}>
                                {item.jobCount} job{item.jobCount !== 1 ? 's' : ''} available
                              </span>
                            ) : (
                              <span
                                className="fw-500 rounded-pill px-3 py-1"
                                style={{ fontSize: '18px', color: item.style.color, backgroundColor: item.style.bg }}
                              >
                                Coming soon
                              </span>
                            )}
                          </div>
                          <div className="pt-2 border-top d-flex justify-content-center">
                            <span className="view-jobs fw-500 d-inline-flex align-items-center tran3s" style={{ fontSize: '16px', color: '#6b7280' }}>
                              {hasJobs ? <>View jobs <i className="bi bi-arrow-right ms-1" style={{ fontSize: '12px' }} /></> : 'No jobs yet'}
                            </span>
                          </div>
                        </>
                      );
                      return (
                        <div key={item.id} className="col-xl-2 col-lg-3 col-md-4 col-sm-6">
                          {hasJobs ? (
                            <Link
                              to={`/job-grid-v3?categoryId=${item.id}`}
                              className="d-block text-center h-100 position-relative overflow-hidden rounded-3 tran3s category-card-link text-decoration-none"
                              onMouseEnter={(e) => {
                                const el = e.currentTarget;
                                el.style.transform = 'translateY(-6px)';
                                el.style.boxShadow = `0 20px 40px rgba(5, 150, 105, 0.12), 0 0 0 1px ${item.style.color}20`;
                                el.style.borderColor = item.style.color;
                                const viewJobs = el.querySelector('.view-jobs');
                                const iconWrap = el.querySelector('.icon-wrap');
                                const titleEl = el.querySelector('.category-title');
                                const underline = el.querySelector('.title-underline');
                                if (viewJobs) viewJobs.style.color = item.style.color;
                                if (iconWrap) {
                                  iconWrap.style.backgroundColor = item.style.color;
                                  const icon = iconWrap.querySelector('i');
                                  if (icon) icon.style.color = '#fff';
                                }
                                if (titleEl) titleEl.style.color = item.style.color;
                                if (underline) underline.style.width = '100%';
                              }}
                              onMouseLeave={(e) => {
                                const el = e.currentTarget;
                                el.style.transform = 'translateY(0)';
                                el.style.boxShadow = '0 4px 20px rgba(0,0,0,0.06)';
                                el.style.borderColor = 'rgba(16, 185, 129, 0.18)';
                                const viewJobs = el.querySelector('.view-jobs');
                                const iconWrap = el.querySelector('.icon-wrap');
                                const titleEl = el.querySelector('.category-title');
                                const underline = el.querySelector('.title-underline');
                                if (viewJobs) viewJobs.style.color = '#6b7280';
                                if (iconWrap) {
                                  iconWrap.style.backgroundColor = item.style.bg;
                                  const icon = iconWrap.querySelector('i');
                                  if (icon) icon.style.color = item.style.color;
                                }
                                if (titleEl) titleEl.style.color = '#111827';
                                if (underline) underline.style.width = '32px';
                              }}
                              style={cardStyle}
                            >
                              {cardContent}
                            </Link>
                          ) : (
                            <div
                              className="d-block text-center h-100 position-relative overflow-hidden rounded-3 tran3s"
                              style={{ ...cardStyle, cursor: 'not-allowed', opacity: 0.92 }}
                            >
                              {cardContent}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </>
          ) : (
            <div className="text-center py-5">
              <div
                className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: '80px', height: '80px', background: 'rgba(16, 185, 129, 0.1)', color: '#059669' }}
              >
                <i className="bi bi-folder-x fs-1" />
              </div>
              <h4 className="fw-600 text-dark mb-2">No categories yet</h4>
              <p className="text-muted mb-0" style={{ fontSize: '15px' }}>Categories will appear here once they are added.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default JobCategories;
