import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { authFetch } from '../../api/api';
import { getProfileIdsFromToken } from '../../api/authService';
import { API_BASE } from '../../api/config';

const SavedCandidates = () => {
  const [appliedCandidates, setAppliedCandidates] = useState([]);
  const [savedCandidates, setSavedCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingAppliedKey, setDeletingAppliedKey] = useState(null);
  const [deletingSavedId, setDeletingSavedId] = useState(null);
  const { employerId } = getProfileIdsFromToken();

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

  const getImageUrl = (profile) => {
    if (!profile) return '/images/candidates/img_01.jpg';
    if (profile.startsWith('http')) return profile;
    return `${API_BASE}/assets/images/profile/${profile}`;
  };

  const formatSalary = (minExpectedSalary, maxExpectedSalary) => {
    const hasMin = minExpectedSalary != null && minExpectedSalary !== 0;
    const hasMax = maxExpectedSalary != null && maxExpectedSalary !== 0;

    if (!hasMin && !hasMax) return 'Not specified';
    if (hasMin && hasMax) {
      return `$${Number(minExpectedSalary).toLocaleString()} - $${Number(maxExpectedSalary).toLocaleString()}`;
    }

    return hasMin
      ? `$${Number(minExpectedSalary).toLocaleString()}`
      : `$${Number(maxExpectedSalary).toLocaleString()}`;
  };

  const formatLocation = (cityName, countryName) => {
    if (cityName && countryName) return `${cityName}, ${countryName}`;
    return cityName || countryName || 'Not specified';
  };

  const fetchCandidates = useCallback(async () => {
    if (!employerId) {
      setAppliedCandidates([]);
      setSavedCandidates([]);
      setError('Employer profile not found in token.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');

      const [appliedRes, savedRes] = await Promise.all([
        authFetch(`/JobApplications/employer/${employerId}`, {}, { logoutOnAuthFailure: false }),
        authFetch(`/SavedCandidates/${employerId}`, {}, { logoutOnAuthFailure: false }),
      ]);

      if (!appliedRes.ok) {
        const message = await getErrorMessageFromResponse(appliedRes, 'Failed to load applied candidates.');
        throw new Error(message);
      }

      if (!savedRes.ok) {
        const message = await getErrorMessageFromResponse(savedRes, 'Failed to load saved candidates.');
        throw new Error(message);
      }

      const [appliedData, savedData] = await Promise.all([appliedRes.json(), savedRes.json()]);
      setAppliedCandidates(Array.isArray(appliedData) ? appliedData : []);
      setSavedCandidates(Array.isArray(savedData) ? savedData : []);
    } catch (err) {
      setAppliedCandidates([]);
      setSavedCandidates([]);
      setError(err instanceof Error ? err.message : 'Failed to load candidates.');
    } finally {
      setLoading(false);
    }
  }, [employerId]);

  useEffect(() => {
    fetchCandidates();
  }, [fetchCandidates]);

  const handleRemoveSaved = async (candidateId) => {
    if (!employerId) return;
    if (!window.confirm('Remove this candidate from saved list?')) return;

    try {
      setDeletingSavedId(candidateId);
      setError('');

      const res = await authFetch(`/SavedCandidates/${employerId}/${candidateId}`, { method: 'DELETE' }, { logoutOnAuthFailure: false });
      if (!res.ok) {
        const message = await getErrorMessageFromResponse(res, 'Failed to remove saved candidate.');
        throw new Error(message);
      }

      setSavedCandidates((prev) => prev.filter((c) => c.candidateId !== candidateId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove saved candidate.');
    } finally {
      setDeletingSavedId(null);
    }
  };

  const handleRemoveApplied = async (candidateId, jobId) => {
    if (!employerId) return;
    if (!window.confirm('Remove this applied candidate from this job?')) return;

    const deletingKey = `${jobId}-${candidateId}`;

    try {
      setDeletingAppliedKey(deletingKey);
      setError('');

      const res = await authFetch(
        `/JobApplications/employer/${employerId}/${candidateId}/${jobId}`,
        { method: 'DELETE' },
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const message = await getErrorMessageFromResponse(res, 'Failed to remove applied candidate.');
        throw new Error(message);
      }

      setAppliedCandidates((prev) => prev.filter((c) => !(c.candidateId === candidateId && c.jobId === jobId)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to remove applied candidate.');
    } finally {
      setDeletingAppliedKey(null);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">Candidates</h2>
        <button className="btn btn-sm btn-outline-success" onClick={fetchCandidates} disabled={loading}>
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
        <>
          <h5 className="mb-3">Applied Candidates</h5>
          <div className="saved-candidates-list mb-4">
        {appliedCandidates.map((candidate) => (
          <div key={`${candidate.jobId}-${candidate.candidateId}`} className="card border-0 shadow-sm mb-3">
            <div className="card-body p-4">
              <div className="row align-items-center">
                <div className="col-lg-4">
                  <div className="d-flex align-items-center">
                    <div className="position-relative me-3">
                      <img
                        src={getImageUrl(candidate.profile)}
                        alt={`${candidate.name || ''} ${candidate.surname || ''}`.trim()}
                        onError={(e) => { e.target.src = '/images/candidates/img_01.jpg'; }}
                        style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                      }}
                      />
                    </div>
                    <div>
                      <small className="text-success d-block mb-1">Applied to: {candidate.jobName || '-'}</small>
                      <h6 className="mb-1">{candidate.name} {candidate.surname}</h6>
                      <small className="text-muted">{candidate.headline || 'Candidate'}</small>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-4 col-6 mt-3 mt-lg-0">
                  <small className="text-muted d-block">Salary Expectation</small>
                  <strong>{formatSalary(candidate.minExpectedSalary, candidate.maxExpectedSalary)}</strong>
                </div>
                <div className="col-lg-3 col-md-4 col-6 mt-3 mt-lg-0">
                  <small className="text-muted d-block">Location</small>
                  <span><i className="bi bi-geo-alt me-1"></i>{formatLocation(candidate.cityName, candidate.countryName)}</span>
                </div>
                <div className="col-lg-3 col-md-4 mt-3 mt-lg-0">
                  <div className="d-flex justify-content-lg-end gap-2">
                    <Link to={`/candidates/${candidate.candidateId}`} className="btn btn-sm btn-outline-success">
                      <i className="bi bi-eye"></i> View Profile
                    </Link>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => handleRemoveApplied(candidate.candidateId, candidate.jobId)}
                      disabled={deletingAppliedKey === `${candidate.jobId}-${candidate.candidateId}`}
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

          {appliedCandidates.length === 0 && (
            <div className="text-center py-4 mb-4 bg-white rounded border">
              <h6 className="mt-2">No applied candidates</h6>
              <p className="text-muted mb-0">Candidates who apply to your jobs will appear here.</p>
            </div>
          )}

          <h5 className="mb-3">Saved Candidates</h5>
          <div className="saved-candidates-list">
            {savedCandidates.map((candidate) => (
              <div key={`saved-${candidate.candidateId}`} className="card border-0 shadow-sm mb-3">
                <div className="card-body p-4">
                  <div className="row align-items-center">
                    <div className="col-lg-4">
                      <div className="d-flex align-items-center">
                        <div className="position-relative me-3">
                          <img
                            src={getImageUrl(candidate.profile)}
                            alt={`${candidate.name || ''} ${candidate.surname || ''}`.trim()}
                            onError={(e) => { e.target.src = '/images/candidates/img_01.jpg'; }}
                            style={{
                            width: '60px',
                            height: '60px',
                            borderRadius: '50%',
                            objectFit: 'cover',
                          }}
                          />
                        </div>
                        <div>
                          <h6 className="mb-1">{candidate.name} {candidate.surname}</h6>
                          <small className="text-muted">{candidate.headline || 'Candidate'}</small>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-2 col-md-4 col-6 mt-3 mt-lg-0">
                      <small className="text-muted d-block">Salary Expectation</small>
                      <strong>{formatSalary(candidate.minExpectedSalary, candidate.maxExpectedSalary)}</strong>
                    </div>
                    <div className="col-lg-3 col-md-4 col-6 mt-3 mt-lg-0">
                      <small className="text-muted d-block">Location</small>
                      <span><i className="bi bi-geo-alt me-1"></i>{formatLocation(candidate.cityName, candidate.countryName)}</span>
                    </div>
                    <div className="col-lg-3 col-md-4 mt-3 mt-lg-0">
                      <div className="d-flex justify-content-lg-end gap-2">
                        <Link to={`/candidates/${candidate.candidateId}`} className="btn btn-sm btn-outline-success">
                          <i className="bi bi-eye"></i> View Profile
                        </Link>
                        <button
                          className="btn btn-sm btn-outline-danger"
                          onClick={() => handleRemoveSaved(candidate.candidateId)}
                          disabled={deletingSavedId === candidate.candidateId}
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
        </>
      )}
      {!loading && appliedCandidates.length === 0 && savedCandidates.length === 0 && (
        <div className="text-center py-5">
          <i className="bi bi-people" style={{fontSize: '48px', color: '#ccc'}}></i>
          <h5 className="mt-3">No candidates yet</h5>
          <p className="text-muted">Applied and saved candidates will appear here.</p>
          <Link to="/dashboard/submit-job" className="btn btn-success">Post a Job</Link>
        </div>
      )}
    </div>
  );
};

export default SavedCandidates;
