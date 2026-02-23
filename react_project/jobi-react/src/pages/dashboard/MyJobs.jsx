import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { API_BASE } from '../../api/config';
import { authFetch } from '../../api/api';
import { getProfileIdsFromToken, getDashboardRole } from '../../api/authService';
import { extractApiErrorMessage } from '../../api/errorUtils';

const MyJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingJobId, setDeletingJobId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [skills, setSkills] = useState([]);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [editingJobId, setEditingJobId] = useState(null);
  const [editError, setEditError] = useState('');
  const [editSuccess, setEditSuccess] = useState('');
  const [editForm, setEditForm] = useState({
    name: '',
    description: '',
    range: 0,
    minSalary: '',
    maxSalary: '',
    expertise: 0,
    jobType: 0,
    experience: '',
    categoryId: 0,
    endedAt: '',
    benefitsText: '',
    requiredSkillsText: '',
    responsibilitiesText: '',
    skillIds: [],
  });
  const role = getDashboardRole();
  const { employerId } = getProfileIdsFromToken();

  const mapJobType = {
    FullTime: 1,
    'Full Time': 1,
    PartTime: 2,
    'Part Time': 2,
    HourlyContract: 3,
    'Hourly Contract': 3,
    FixedPrice: 4,
    'Fixed Price': 4,
  };

  const mapRange = {
    Daily: 1,
    Weekly: 2,
    Monthly: 3,
    Yearly: 4,
  };

  const mapExpertise = {
    NoExperience: 1,
    'No Experience': 1,
    Intermediate: 2,
    Expert: 3,
  };

  const toEnumValue = (value, mapObj) => {
    if (typeof value === 'number') return value;
    if (typeof value === 'string') {
      const numeric = Number(value);
      if (!Number.isNaN(numeric) && numeric > 0) return numeric;
      return mapObj[value] || 0;
    }
    return 0;
  };

  const toDateTimeLocalValue = (value) => {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${year}-${month}-${day}T${hours}:${minutes}`;
  };

  const parseLines = (text) =>
    text
      .split('\n')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    const numericFields = ['range', 'expertise', 'jobType', 'categoryId', 'minSalary', 'maxSalary', 'experience'];
    setEditForm((prev) => ({
      ...prev,
      [name]: numericFields.includes(name) ? (value === '' ? '' : Number(value)) : value,
    }));
  };

  const toggleEditSkill = (skillId) => {
    setEditForm((prev) => ({
      ...prev,
      skillIds: prev.skillIds.includes(skillId)
        ? prev.skillIds.filter((id) => id !== skillId)
        : [...prev.skillIds, skillId],
    }));
  };

  const fetchEmployerJobs = useCallback(async () => {
    if (role !== 'Employer') {
      setJobs([]);
      setError('Only employer accounts can access this page.');
      setLoading(false);
      return;
    }

    if (!employerId) {
      setJobs([]);
      setError('Employer claim not found. Please log in again.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError('');

      const res = await authFetch(
        `/Jobs?page=1&take=200&EmployerId=${employerId}`,
        {},
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to load jobs.', res.status));
      }

      const data = await res.json();
      const items = Array.isArray(data)
        ? data
        : Array.isArray(data?.items)
          ? data.items
          : Array.isArray(data?.Items)
            ? data.Items
            : [];

      setJobs(items);
    } catch (err) {
      setJobs([]);
      setError(err instanceof Error ? err.message : 'Failed to load jobs.');
    } finally {
      setLoading(false);
    }
  }, [employerId, role]);

  useEffect(() => {
    fetchEmployerJobs();
  }, [fetchEmployerJobs]);

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const [categoriesRes, skillsRes] = await Promise.all([
          fetch(`${API_BASE}/Categories?page=1&take=100`),
          fetch(`${API_BASE}/Skills`),
        ]);

        if (categoriesRes.ok) {
          const categoriesData = await categoriesRes.json();
          setCategories(Array.isArray(categoriesData) ? categoriesData : []);
        }

        if (skillsRes.ok) {
          const skillsData = await skillsRes.json();
          setSkills(Array.isArray(skillsData) ? skillsData : []);
        }
      } catch {
      }
    };

    fetchMeta();
  }, []);

  const openEditModal = async (jobId) => {
    try {
      setIsEditOpen(true);
      setEditLoading(true);
      setEditError('');
      setEditSuccess('');
      setEditingJobId(jobId);

      const res = await authFetch(`/Jobs/${jobId}`, {}, { logoutOnAuthFailure: false });
      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to load job details.', res.status));
      }

      const job = await res.json();
      const existingSkills = Array.isArray(job?.getSkills)
        ? job.getSkills.map((s) => s?.id ?? s?.Id).filter((id) => Number(id) > 0)
        : [];
      const categoryNameFromApi = job?.category || job?.categoryName || '';
      const categoryIdFromApi = Number(job?.categoryId ?? job?.CategoryId ?? 0);
      const categoryMatchedByName = categories.find(
        (c) => (c?.name || '').trim().toLowerCase() === categoryNameFromApi.trim().toLowerCase()
      );
      const resolvedCategoryId = categoryIdFromApi > 0
        ? categoryIdFromApi
        : Number(categoryMatchedByName?.id || 0);

      setEditForm({
        name: job?.name || '',
        description: job?.description || '',
        range: toEnumValue(job?.range, mapRange),
        minSalary: job?.minSalary ?? '',
        maxSalary: job?.maxSalary ?? '',
        expertise: toEnumValue(job?.expertise, mapExpertise),
        jobType: toEnumValue(job?.jobType, mapJobType),
        experience: job?.experienceDemand ?? '',
        categoryId: resolvedCategoryId,
        endedAt: toDateTimeLocalValue(job?.endedAt),
        benefitsText: Array.isArray(job?.benefits) ? job.benefits.join('\n') : '',
        requiredSkillsText: Array.isArray(job?.requiredSkills) ? job.requiredSkills.join('\n') : '',
        responsibilitiesText: Array.isArray(job?.responsibilities) ? job.responsibilities.join('\n') : '',
        skillIds: existingSkills,
      });
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Failed to load job details.');
    } finally {
      setEditLoading(false);
    }
  };

  const closeEditModal = () => {
    setIsEditOpen(false);
    setEditLoading(false);
    setUpdating(false);
    setEditingJobId(null);
    setEditError('');
    setEditSuccess('');
  };

  const handleUpdateJob = async (e) => {
    e.preventDefault();
    if (!editingJobId) return;

    setEditError('');
    setEditSuccess('');
    setUpdating(true);

    try {
      if (!employerId) throw new Error('Employer claim not found. Please log in again.');
      if (Number(editForm.categoryId) <= 0) throw new Error('Please select category.');
      if (Number(editForm.jobType) <= 0) throw new Error('Please select job type.');
      if (Number(editForm.range) <= 0) throw new Error('Please select salary range.');
      if (Number(editForm.expertise) <= 0) throw new Error('Please select expertise.');
      if (editForm.experience === '' || editForm.experience === null || Number(editForm.experience) < 0) throw new Error('Experience must be 0 or greater.');
      if (Number(editForm.maxSalary) < Number(editForm.minSalary)) {
        throw new Error('Max salary must be greater than min salary.');
      }
      if (editForm.skillIds.length === 0) throw new Error('Please select at least one skill.');
      if (!editForm.endedAt) throw new Error('Please select deadline.');

      const responsibilities = parseLines(editForm.responsibilitiesText);
      const requiredSkills = parseLines(editForm.requiredSkillsText);
      const benefits = parseLines(editForm.benefitsText);

      if (responsibilities.length === 0) throw new Error('Please enter at least one responsibility.');
      if (requiredSkills.length === 0) throw new Error('Please enter at least one required skill text.');
      if (benefits.length === 0) throw new Error('Please enter at least one benefit.');

      const payload = {
        name: editForm.name,
        description: editForm.description,
        range: Number(editForm.range),
        minSalary: Number(editForm.minSalary),
        maxSalary: Number(editForm.maxSalary),
        expertise: Number(editForm.expertise),
        jobType: Number(editForm.jobType),
        experience: Number(editForm.experience),
        categoryId: Number(editForm.categoryId),
        employerUserId: employerId,
        endedAt: new Date(editForm.endedAt).toISOString(),
        benefits,
        requiredSkills,
        responsibilities,
        skillIds: editForm.skillIds,
      };

      const res = await authFetch(
        `/Jobs/${editingJobId}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        },
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to update job.', res.status));
      }

      setEditSuccess('Job updated successfully.');
      await fetchEmployerJobs();
      setTimeout(() => closeEditModal(), 700);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Failed to update job.');
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteJob = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;

    try {
      setDeletingJobId(jobId);
      setError('');

      const res = await authFetch(
        `/Jobs/${jobId}`,
        { method: 'DELETE' },
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(extractApiErrorMessage(errText, 'Failed to delete job.', res.status));
      }

      setJobs((prev) => prev.filter((j) => j.id !== jobId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete job.');
    } finally {
      setDeletingJobId(null);
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="mb-0">My Jobs</h2>
        <button className="btn btn-sm btn-outline-success" onClick={fetchEmployerJobs} disabled={loading}>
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

      {!loading && jobs.map((job) => (
        <div key={job.id} className="card border-0 shadow-sm mb-3">
          <div className="card-body p-4">
            <div className="row align-items-center">
              <div className="col-lg-4">
                <h6 className="mb-1">{job.name}</h6>
                <small className="text-muted">{job.categoryName}</small>
              </div>

              <div className="col-lg-2 col-md-4 col-6 mt-3 mt-lg-0">
                <small className="text-muted d-block">Type</small>
                <span className="badge bg-success-subtle text-success">{job.jobType}</span>
              </div>

              <div className="col-lg-3 col-md-4 col-6 mt-3 mt-lg-0">
                <small className="text-muted d-block">Salary</small>
                <strong>${job.minSalary} - ${job.maxSalary}</strong>
              </div>

              <div className="col-lg-3 col-md-4 mt-3 mt-lg-0">
                <div className="d-flex justify-content-lg-end gap-2">
                  <Link to={`/jobs/${job.id}`} className="btn btn-sm btn-outline-success">
                    <i className="bi bi-eye"></i> View
                  </Link>
                  <button
                    className="btn btn-sm btn-outline-primary"
                    onClick={() => openEditModal(job.id)}
                  >
                    <i className="bi bi-pencil"></i> Edit
                  </button>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteJob(job.id)}
                    disabled={deletingJobId === job.id}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>

            <div className="row mt-3">
              <div className="col-md-6">
                <small className="text-muted">Location: </small>
                <span>{job.city}, {job.country}</span>
              </div>
              <div className="col-md-6 text-md-end">
                <small className="text-muted">Deadline: </small>
                <span>{job.endedAt ? new Date(job.endedAt).toLocaleDateString() : '-'}</span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {!loading && jobs.length === 0 && !error && (
        <div className="text-center py-5">
          <i className="bi bi-briefcase" style={{ fontSize: '48px', color: '#ccc' }}></i>
          <h5 className="mt-3">No jobs yet</h5>
          <p className="text-muted">Your posted jobs will appear here.</p>
          <Link to="/dashboard/submit-job" className="btn btn-success">Post a Job</Link>
        </div>
      )}

      {isEditOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ backgroundColor: 'rgba(0,0,0,0.45)', zIndex: 2000, padding: '20px' }}
        >
          <div className="bg-white rounded shadow w-100" style={{ maxWidth: '900px', maxHeight: '90vh', overflow: 'auto' }}>
            <div className="d-flex justify-content-between align-items-center border-bottom p-3">
              <h5 className="mb-0">Update Job</h5>
              <button className="btn btn-sm btn-outline-secondary" onClick={closeEditModal}>Close</button>
            </div>

            <div className="p-3">
              {editError && <div className="alert alert-danger mb-3">{editError}</div>}
              {editSuccess && <div className="alert alert-success mb-3">{editSuccess}</div>}

              {editLoading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-success" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleUpdateJob}>
                  <div className="row">
                    <div className="col-md-8 mb-3">
                      <label className="form-label">Job Title*</label>
                      <input className="form-control" name="name" value={editForm.name} onChange={handleEditChange} required />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Category*</label>
                      <select className="form-select" name="categoryId" value={editForm.categoryId} onChange={handleEditChange} required>
                        <option value={0}>Select</option>
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>{c.name}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12 mb-3">
                      <label className="form-label">Description*</label>
                      <textarea className="form-control" rows="4" name="description" value={editForm.description} onChange={handleEditChange} required />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Job Type*</label>
                      <select className="form-select" name="jobType" value={editForm.jobType} onChange={handleEditChange} required>
                        <option value={0}>Select</option>
                        <option value={1}>Full Time</option>
                        <option value={2}>Part Time</option>
                        <option value={3}>Hourly Contract</option>
                        <option value={4}>Fixed Price</option>
                      </select>
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Salary Range*</label>
                      <select className="form-select" name="range" value={editForm.range} onChange={handleEditChange} required>
                        <option value={0}>Select</option>
                        <option value={1}>Daily</option>
                        <option value={2}>Weekly</option>
                        <option value={3}>Monthly</option>
                        <option value={4}>Yearly</option>
                      </select>
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Expertise*</label>
                      <select className="form-select" name="expertise" value={editForm.expertise} onChange={handleEditChange} required>
                        <option value={0}>Select</option>
                        <option value={1}>No Experience</option>
                        <option value={2}>Intermediate</option>
                        <option value={3}>Expert</option>
                      </select>
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Min Salary*</label>
                      <input type="number" className="form-control" name="minSalary" value={editForm.minSalary} onChange={handleEditChange} min={1} required />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Max Salary*</label>
                      <input type="number" className="form-control" name="maxSalary" value={editForm.maxSalary} onChange={handleEditChange} min={1} required />
                    </div>
                    <div className="col-md-4 mb-3">
                      <label className="form-label">Experience (years)*</label>
                      <input type="number" className="form-control" name="experience" value={editForm.experience} onChange={handleEditChange} min={0} required />
                    </div>
                    <div className="col-md-6 mb-3">
                      <label className="form-label">Application Deadline*</label>
                      <input type="datetime-local" className="form-control" name="endedAt" value={editForm.endedAt} onChange={handleEditChange} required />
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Skills*</label>
                    <div className="d-flex flex-wrap gap-2">
                      {skills.map((skill) => {
                        const selected = editForm.skillIds.includes(skill.id);
                        return (
                          <button
                            key={skill.id}
                            type="button"
                            className={`btn btn-sm ${selected ? 'btn-success' : 'btn-outline-secondary'}`}
                            onClick={() => toggleEditSkill(skill.id)}
                          >
                            {selected ? '✓ ' : ''}{skill.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Responsibilities* (one per line)</label>
                    <textarea className="form-control" rows="3" name="responsibilitiesText" value={editForm.responsibilitiesText} onChange={handleEditChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Required Skills Text* (one per line)</label>
                    <textarea className="form-control" rows="3" name="requiredSkillsText" value={editForm.requiredSkillsText} onChange={handleEditChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Benefits* (one per line)</label>
                    <textarea className="form-control" rows="3" name="benefitsText" value={editForm.benefitsText} onChange={handleEditChange} required />
                  </div>

                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={updating}>
                      {updating ? 'Updating...' : 'Update Job'}
                    </button>
                    <button type="button" className="btn btn-outline-secondary" onClick={closeEditModal} disabled={updating}>
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyJobs;
