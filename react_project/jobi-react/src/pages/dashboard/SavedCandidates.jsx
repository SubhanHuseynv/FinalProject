import React from 'react';
import { Link } from 'react-router-dom';

const SavedCandidates = () => {
  const savedCandidates = [
    {
      id: 1,
      name: 'Ali Mammadov',
      title: 'Senior Developer',
      skills: ['React', 'Node.js', 'TypeScript'],
      salary: '$50k-$70k',
      location: 'Baku, Azerbaijan',
      online: true
    },
    {
      id: 2,
      name: 'Aysel Hasanova',
      title: 'UI/UX Designer',
      skills: ['Figma', 'Adobe XD', 'CSS'],
      salary: '$35k-$50k',
      location: 'Remote',
      online: false
    },
    {
      id: 3,
      name: 'Rashad Aliyev',
      title: 'DevOps Engineer',
      skills: ['AWS', 'Docker', 'Kubernetes'],
      salary: '$60k-$80k',
      location: 'Baku, Azerbaijan',
      online: true
    }
  ];

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Saved Candidates</h2>
        <select className="form-select" style={{width: 'auto'}}>
          <option>Newest</option>
          <option>By Name</option>
          <option>By Salary</option>
        </select>
      </div>

      <div className="saved-candidates-list">
        {savedCandidates.map((candidate) => (
          <div key={candidate.id} className="card border-0 shadow-sm mb-3">
            <div className="card-body p-4">
              <div className="row align-items-center">
                <div className="col-lg-4">
                  <div className="d-flex align-items-center">
                    <div className="position-relative me-3">
                      <div style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        background: '#00bf58',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#fff',
                        fontSize: '24px',
                        fontWeight: 'bold'
                      }}>
                        {candidate.name.charAt(0)}
                      </div>
                      {candidate.online && (
                        <span 
                          className="position-absolute" 
                          style={{
                            bottom: '2px',
                            right: '2px',
                            width: '12px',
                            height: '12px',
                            background: '#28a745',
                            borderRadius: '50%',
                            border: '2px solid #fff'
                          }}
                        ></span>
                      )}
                    </div>
                    <div>
                      <h6 className="mb-1">{candidate.name}</h6>
                      <small className="text-muted">{candidate.title}</small>
                      <div className="d-flex flex-wrap gap-1 mt-1">
                        {candidate.skills.slice(0, 3).map((skill, idx) => (
                          <span key={idx} className="badge bg-light text-dark" style={{fontSize: '10px'}}>
                            {skill}
                          </span>
                        ))}
                        {candidate.skills.length > 3 && (
                          <span className="badge bg-secondary" style={{fontSize: '10px'}}>
                            +{candidate.skills.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-4 col-6 mt-3 mt-lg-0">
                  <small className="text-muted d-block">Salary Expectation</small>
                  <strong>{candidate.salary}/year</strong>
                </div>
                <div className="col-lg-3 col-md-4 col-6 mt-3 mt-lg-0">
                  <small className="text-muted d-block">Location</small>
                  <span><i className="bi bi-geo-alt me-1"></i>{candidate.location}</span>
                </div>
                <div className="col-lg-3 col-md-4 mt-3 mt-lg-0">
                  <div className="d-flex justify-content-lg-end gap-2">
                    <Link to={`/candidate-profile-v1/${candidate.id}`} className="btn btn-sm btn-outline-success">
                      <i className="bi bi-eye"></i> View Profile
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

      {savedCandidates.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-people" style={{fontSize: '48px', color: '#ccc'}}></i>
          <h5 className="mt-3">No saved candidates</h5>
          <p className="text-muted">Save candidates to view them here.</p>
          <Link to="/candidates-v1" className="btn btn-success">Browse Candidates</Link>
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

export default SavedCandidates;
