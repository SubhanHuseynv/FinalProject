import React, { useEffect, useState } from 'react';
import { API_BASE } from '../../api/config';
import { getProfileIdsFromToken } from '../../api/authService';
import { authFetch } from '../../api/api';
import { extractApiErrorMessage } from '../../api/errorUtils';

const SubmitJob = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [categories, setCategories] = useState([]);
  const [skills, setSkills] = useState([]);

  const [formData, setFormData] = useState({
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

  useEffect(() => {
    const fetchData = async () => {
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
        setError('Failed to load categories or skills.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numericFields = ['range', 'expertise', 'jobType', 'categoryId', 'minSalary', 'maxSalary', 'experience'];
    setFormData((prev) => ({
      ...prev,
      [name]: numericFields.includes(name) ? (value === '' ? '' : Number(value)) : value,
    }));
  };

  const toggleSkill = (skillId) => {
    setFormData((prev) => ({
      ...prev,
      skillIds: prev.skillIds.includes(skillId)
        ? prev.skillIds.filter((id) => id !== skillId)
        : [...prev.skillIds, skillId],
    }));
  };

  const parseLines = (text) =>
    text
      .split('\n')
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      const { employerId } = getProfileIdsFromToken();
      if (!employerId) throw new Error('Employer claim not found. Please log in again.');

      const responsibilities = parseLines(formData.responsibilitiesText);
      const requiredSkills = parseLines(formData.requiredSkillsText);
      const benefits = parseLines(formData.benefitsText);

      if (Number(formData.categoryId) <= 0) throw new Error('Please select category.');
      if (Number(formData.jobType) <= 0) throw new Error('Please select job type.');
      if (Number(formData.range) <= 0) throw new Error('Please select salary range.');
      if (Number(formData.expertise) <= 0) throw new Error('Please select expertise.');
      if (formData.experience === '' || formData.experience === null || Number(formData.experience) < 0) throw new Error('Experience must be 0 or greater.');
      if (Number(formData.maxSalary) < Number(formData.minSalary)) {
        throw new Error('Max salary must be greater than min salary.');
      }
      if (formData.skillIds.length === 0) throw new Error('Please select at least one skill.');
      if (responsibilities.length === 0) throw new Error('Please enter at least one responsibility.');
      if (requiredSkills.length === 0) throw new Error('Please enter at least one required skill text.');
      if (benefits.length === 0) throw new Error('Please enter at least one benefit.');
      if (!formData.endedAt) throw new Error('Please select deadline.');

      const deadline = new Date(formData.endedAt);
      const minDeadline = new Date(Date.now() + 24 * 60 * 60 * 1000);
      if (deadline < minDeadline) throw new Error('Deadline must be at least 1 day later.');

      const payload = {
        name: formData.name,
        description: formData.description,
        range: Number(formData.range),
        minSalary: Number(formData.minSalary),
        maxSalary: Number(formData.maxSalary),
        expertise: Number(formData.expertise),
        jobType: Number(formData.jobType),
        experience: Number(formData.experience),
        deadlineType: 1,
        categoryId: Number(formData.categoryId),
        employerUserId: employerId,
        endedAt: deadline.toISOString(),
        benefits,
        requiredSkills,
        responsibilities,
        skillIds: formData.skillIds,
      };

      const res = await authFetch(
        '/Jobs',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(payload),
        },
        { logoutOnAuthFailure: false }
      );

      if (!res.ok) {
        const errText = await res.text();
        if (!errText) {
          if (res.status === 401) throw new Error('Session expired. Please log in again.');
          if (res.status === 403) throw new Error('Only employer accounts can post jobs.');
          if (res.status === 400) throw new Error('Invalid job payload. Please check all required fields.');
        }
        throw new Error(extractApiErrorMessage(errText, 'Failed to post job.', res.status));
      }

      setSuccess('Job posted successfully.');
      setFormData({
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
    } catch (err) {
      setError(err.message || 'Post job failed.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '320px' }}>
        <div className="spinner-border text-success" role="status" />
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4">Post a New Job</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-4">Job Details</h5>
            <div className="row">
              <div className="col-md-8 mb-3">
                <label className="form-label">Job Title*</label>
                <input className="form-control" name="name" value={formData.name} onChange={handleChange} required />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Category*</label>
                <select className="form-select" name="categoryId" value={formData.categoryId} onChange={handleChange} required>
                  <option value={0}>Select</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-12 mb-3">
                <label className="form-label">Description*</label>
                <textarea className="form-control" rows="4" name="description" value={formData.description} onChange={handleChange} required />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Job Type*</label>
                <select className="form-select" name="jobType" value={formData.jobType} onChange={handleChange} required>
                  <option value={0}>Select</option>
                  <option value={1}>Full Time</option>
                  <option value={2}>Part Time</option>
                  <option value={3}>Hourly Contract</option>
                  <option value={4}>Fixed Price</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Salary Range*</label>
                <select className="form-select" name="range" value={formData.range} onChange={handleChange} required>
                  <option value={0}>Select</option>
                  <option value={1}>Daily</option>
                  <option value={2}>Weekly</option>
                  <option value={3}>Monthly</option>
                  <option value={4}>Yearly</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Expertise*</label>
                <select className="form-select" name="expertise" value={formData.expertise} onChange={handleChange} required>
                  <option value={0}>Select</option>
                  <option value={1}>No Experience</option>
                  <option value={2}>Intermediate</option>
                  <option value={3}>Expert</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Min Salary*</label>
                <input type="number" className="form-control" name="minSalary" value={formData.minSalary} onChange={handleChange} min={1} required />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Max Salary*</label>
                <input type="number" className="form-control" name="maxSalary" value={formData.maxSalary} onChange={handleChange} min={1} required />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Experience (years)*</label>
                <input type="number" className="form-control" name="experience" value={formData.experience} onChange={handleChange} min={0} required />
              </div>
              <div className="col-md-6 mb-0">
                <label className="form-label">Application Deadline*</label>
                <input type="datetime-local" className="form-control" name="endedAt" value={formData.endedAt} onChange={handleChange} required />
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-4">Skills</h5>
            <div className="d-flex flex-wrap gap-2">
              {skills.map((skill) => {
                const selected = formData.skillIds.includes(skill.id);
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={`btn btn-sm ${selected ? 'btn-success' : 'btn-outline-secondary'}`}
                    onClick={() => toggleSkill(skill.id)}
                  >
                    {selected ? '✓ ' : ''}{skill.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-4">Responsibilities / Requirements / Benefits</h5>
            <div className="mb-3">
              <label className="form-label">Responsibilities* (one per line)</label>
              <textarea className="form-control" rows="4" name="responsibilitiesText" value={formData.responsibilitiesText} onChange={handleChange} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Required Skills Text* (one per line)</label>
              <textarea className="form-control" rows="4" name="requiredSkillsText" value={formData.requiredSkillsText} onChange={handleChange} required />
            </div>
            <div className="mb-0">
              <label className="form-label">Benefits* (one per line)</label>
              <textarea className="form-control" rows="4" name="benefitsText" value={formData.benefitsText} onChange={handleChange} required />
            </div>
          </div>
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-success btn-lg" disabled={saving}>
            {saving ? 'Posting...' : 'Post Job'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubmitJob;
