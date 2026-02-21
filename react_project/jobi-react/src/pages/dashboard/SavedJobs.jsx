import React from 'react';
import { Link } from 'react-router-dom';

const SavedJobs = () => {
  const savedJobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'Tech Corp',
      logo: '/images/logo/media_22.png',
      type: 'Full Time',
      salary: '$50k-$70k',
      location: 'Baku, Azerbaijan',
      category: 'Developer'
    },
    {
      id: 2,
      title: 'UI/UX Designer',
      company: 'Design Studio',
      logo: '/images/logo/media_23.png',
      type: 'Part Time',
      salary: '$30k-$45k',
      location: 'Remote',
      category: 'Design'
    },
    {
      id: 3,
      title: 'Marketing Manager',
      company: 'Marketing Inc',
      logo: '/images/logo/media_24.png',
      type: 'Full Time',
      salary: '$40k-$55k',
      location: 'Baku, Azerbaijan',
      category: 'Marketing'
    }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Saved Jobs</h2>
        <select className="form-select" style={{width: 'auto'}}>
          <option>Newest</option>
          <option>Category</option>
          <option>Job Type</option>
        </select>
      </div>

      <div className="saved-jobs-list">
        {savedJobs.map((job) => (
          <div key={job.id} className="card border-0 shadow-sm mb-3">
            <div className="card-body p-4">
              <div className="row align-items-center">
                <div className="col-lg-4">
                  <div className="d-flex align-items-center">
                    <div className="me-3" style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: '8px',
                      background: '#f5f5f5',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <i className="bi bi-building" style={{fontSize: '24px', color: '#00bf58'}}></i>
                    </div>
                    <div>
                      <h6 className="mb-1">{job.title}</h6>
                      <small className="text-muted">{job.company}</small>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-4 col-6 mt-3 mt-lg-0">
                  <span className={`badge ${job.type === 'Full Time' ? 'bg-success' : 'bg-warning text-dark'}`}>
                    {job.type}
                  </span>
                  <div className="mt-1"><strong>{job.salary}</strong> / year</div>
                </div>
                <div className="col-lg-3 col-md-4 col-6 mt-3 mt-lg-0">
                  <div><i className="bi bi-geo-alt me-1"></i>{job.location}</div>
                  <small className="text-muted">{job.category}</small>
                </div>
                <div className="col-lg-3 col-md-4 mt-3 mt-lg-0">
                  <div className="d-flex justify-content-lg-end gap-2">
                    <Link to={`/job-details-v1/${job.id}`} className="btn btn-sm btn-outline-success">
                      <i className="bi bi-eye"></i> View
                    </Link>
                    <button className="btn btn-sm btn-outline-danger">
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {savedJobs.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-bookmark" style={{fontSize: '48px', color: '#ccc'}}></i>
          <h5 className="mt-3">No saved jobs</h5>
          <p className="text-muted">Save job listings to view them here.</p>
          <Link to="/job-grid-v3" className="btn btn-success">Browse Jobs</Link>
        </div>
      )}

      <nav className="mt-4">
        <ul className="pagination justify-content-end">
          <li className="page-item active"><a className="page-link" href="#">1</a></li>
          <li className="page-item"><a className="page-link" href="#">2</a></li>
          <li className="page-item"><a className="page-link" href="#">3</a></li>
          <li className="page-item"><a className="page-link" href="#"><i className="bi bi-chevron-right"></i></a></li>
        </ul>
      </nav>
    </div>
  );
};

export default SavedJobs;
