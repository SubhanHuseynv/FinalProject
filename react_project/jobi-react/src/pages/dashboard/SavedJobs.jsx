import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { authFetch } from '../../api/api';
import { getProfileIdsFromToken } from '../../api/authService';
import { API_BASE } from '../../api/config';

const SavedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [removingJobId, setRemovingJobId] = useState(null);
  const { candidateId } = getProfileIdsFromToken();

  const getErrorMessageFromResponse = async (res, fallback) => {
    const raw = await res.text();
    if (!raw || !raw.trim()) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed?.Messages || parsed?.messages || parsed?.message || parsed?.title || fallback;
    } catch {
      return raw;
    }
  };

  const formatSalary = (minSalary, maxSalary, range) => {
    const hasMin = minSalary != null;
    const hasMax = maxSalary != null;
    const amount = hasMin && hasMax
      ? `$${Number(minSalary).toLocaleString()}-$${Number(maxSalary).toLocaleString()}`
      : hasMin
        ? `$${Number(minSalary).toLocaleString()}`
        : hasMax
          ? `$${Number(maxSalary).toLocaleString()}`
          : 'Not specified';
    return range ? `${amount} / ${range}` : amount;
  };

  const formatLocation = (city, country) => {
    if (city && country) return `${city}, ${country}`;
    return city || country || 'Not specified';
  };

  const getEmployerImageUrl = (profile) => {
    if (!profile) return '/images/logo/media_22.png';
    if (profile.startsWith('http')) return profile;
    return `${API_BASE}/assets/images/profile/${profile}`;
  };

  const fetchSavedJobs = useCallback(async () => {
    if (!candidateId) {
      setSavedJobs([]);
      setLoading(false);
      setError('Candidate profile not found in token.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      const res = await authFetch(`/SavedJobs/${candidateId}`, {}, { logoutOnAuthFailure: false });
      if (!res.ok) {
        const message = await getErrorMessageFromResponse(res, 'Failed to load saved jobs.');
        throw new Error(message);
      }
      const data = await res.json();
      setSavedJobs(Array.isArray(data) ? data : []);
    } catch (err) {
      setSavedJobs([]);
      setError(err instanceof Error ? err.message : 'Failed to load saved jobs.');
    } finally {
      setLoading(false);
    }
  }, [candidateId]);

  useEffect(() => {
    fetchSavedJobs();
  }, [fetchSavedJobs]);

  const handleRemoveSavedJob = async (jobId) => {
    if (!candidateId) return;
    if (!window.confirm('Remove this job from saved jobs?')) return;

    try {
      setRemovingJobId(jobId);
      setError('');
      const res = await authFetch(
        `/SavedJobs/${candidateId}/${jobId}`,
        { method: 'DELETE' },
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const message = await getErrorMessageFromResponse(res, 'Failed to remove saved job.');
        throw new Error(message);
      }

      setSavedJobs((prev) => prev.filter((j) => j.jobId !== jobId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove saved job.');
    } finally {
      setRemovingJobId(null);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Saved Jobs</h2>
        <button className="btn btn-sm btn-outline-success" onClick={fetchSavedJobs} disabled={loading}>
          Refresh
        </button>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {loading && (
        <div className="text-center py-5">
          <div className="spinner-border text-success" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      {!loading && (
        <div className="saved-jobs-list">
          {savedJobs.map((job) => (
            <div key={job.jobId} className="card border-0 shadow-sm mb-3">
              <div className="card-body p-4">
                <div className="row align-items-center">
                  <div className="col-lg-4">
                    <div className="d-flex align-items-center">
                      <img
                        src={getEmployerImageUrl(job.employerProfile)}
                        alt={job.employerName || 'Employer'}
                        onError={(e) => { e.currentTarget.src = '/images/logo/media_22.png'; }}
                        style={{
                          width: '60px',
                          height: '60px',
                          borderRadius: '50%',
                          objectFit: 'cover',
                          marginRight: '12px',
                        }}
                      />
                      <div style={{ minWidth: 0, overflow: 'hidden', flex: 1 }}>
                        <h6 className="mb-1 text-truncate" style={{ color: '#111827' }} title={job.jobName}>{job.jobName}</h6>
                        <small style={{ color: '#4b5563' }}>{job.employerName || 'Employer'}</small>
                      </div>
                    </div>
                  </div>
                  <div className="col-lg-2 col-md-4 col-6 mt-3 mt-lg-0">
                    <span
                      className="badge"
                      style={{
                        backgroundColor: '#dcfce7',
                        color: '#166534',
                        border: '1px solid #86efac',
                        fontWeight: 600,
                      }}
                    >
                      {job.jobType || 'N/A'}
                    </span>
                    <div className="mt-1" style={{ color: '#111827' }}>
                      <strong>{formatSalary(job.minSalary, job.maxSalary, job.range)}</strong>
                    </div>
                  </div>
                  <div className="col-lg-3 col-md-4 col-6 mt-3 mt-lg-0">
                    <div style={{ color: '#1f2937' }}><i className="bi bi-geo-alt me-1"></i>{formatLocation(job.city, job.country)}</div>
                    <small style={{ color: '#6b7280' }}>{job.categoryName || 'Category not specified'}</small>
                  </div>
                  <div className="col-lg-3 col-md-4 mt-3 mt-lg-0">
                    <div className="d-flex justify-content-lg-end gap-2">
                      <Link to={`/jobs/${job.jobId}`} className="btn btn-sm btn-outline-success">
                        <i className="bi bi-eye"></i> View
                      </Link>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleRemoveSavedJob(job.jobId)}
                        disabled={removingJobId === job.jobId}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && savedJobs.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-bookmark" style={{fontSize: '48px', color: '#ccc'}}></i>
          <h5 className="mt-3">No saved jobs</h5>
          <p className="text-muted">Save job listings to view them here.</p>
          <Link to="/jobs" className="btn btn-success">Browse Jobs</Link>
        </div>
      )}
    </div>
  );
};

export default SavedJobs;
