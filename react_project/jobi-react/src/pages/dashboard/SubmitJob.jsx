import React, { useEffect, useState } from 'react';
import { API_BASE } from '../../api/config';
import { getProfileIdsFromToken } from '../../api/authService';
import { authFetch } from '../../api/api';
import { extractApiErrorMessage } from '../../api/errorUtils';

const mapJobError = (msg) => {
  const m = (msg || '').toLowerCase();
  if (m.includes('employer') || m.includes('claim')) return 'Employer not found. Please log in again.';
  if (m.includes('session') || m.includes('expired')) return 'Session expired. Please log in again.';
  if (m.includes('category')) return 'Please select a valid category.';
  if (m.includes('skill')) return 'Please select at least one skill.';
  if (m.includes('salary')) return 'Please check salary values. Maximum must be greater than minimum.';
  if (m.includes('deadline')) return 'Application deadline must be at least 1 day from now.';
  if (m.includes('experience')) return 'Please enter a valid years of experience (0 or greater).';
  return msg;
};

const SubmitJob = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [skillsError, setSkillsError] = useState('');
  const [success, setSuccess] = useState('');
  const [categories, setCategories] = useState([]);
  const [skills, setSkills] = useState([]);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    range: '',
    minSalary: '',
    maxSalary: '',
    expertise: '',
    jobType: '',
    english: '',
    experience: '',
    categoryId: '',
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

  const clearFieldError = (field) => {
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numericFields = ['range', 'expertise', 'jobType', 'english', 'categoryId', 'minSalary', 'maxSalary', 'experience'];
    setFormData((prev) => ({
      ...prev,
      [name]: numericFields.includes(name) ? (value === '' ? '' : Number(value)) : value,
    }));
    setError('');
    clearFieldError(name);
  };

  const validateExperience = () => {
    const exp = Number(formData.experience);
    if (formData.experience === '' || formData.experience === null || !Number.isFinite(exp)) {
      setFieldErrors((prev) => ({ ...prev, experience: 'Please enter years of experience.' }));
      return;
    }
    if (exp < 0) {
      setFieldErrors((prev) => ({ ...prev, experience: 'Years of experience must be 0 or greater.' }));
      return;
    }
    clearFieldError('experience');
  };

  const toggleSkill = (skillId) => {
    setSkillsError('');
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

  const scrollToError = (selector) => {
    const scroll = () => {
      const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(scroll));
  };

  const setFieldError = (field, message) => {
    setFieldErrors((prev) => ({ ...prev, [field]: message }));
    setError('');
    setSkillsError('');
    setTimeout(() => scrollToError(`#field-${field}`), 50);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setFieldErrors({});
    setSkillsError('');
    setSuccess('');

    const { employerId } = getProfileIdsFromToken();
    if (!employerId) {
      setError('Employer not found. Please log in again.');
      setTimeout(() => scrollToError('#post-job-error'), 50);
      return;
    }

    if (!formData.name?.trim()) {
      setFieldError('name', 'Please fill out this field.');
      return;
    }
    if (formData.name.trim().length < 3) {
      setFieldError('name', 'Job title must be at least 3 characters.');
      return;
    }
    if (!formData.description?.trim()) {
      setFieldError('description', 'Please fill out this field.');
      return;
    }
    if (formData.description.trim().length < 10) {
      setFieldError('description', 'Description must be at least 10 characters.');
      return;
    }
    if (!formData.categoryId || Number(formData.categoryId) <= 0) {
      setFieldError('categoryId', 'Please select category.');
      return;
    }
    if (!formData.jobType || Number(formData.jobType) <= 0) {
      setFieldError('jobType', 'Please select job type.');
      return;
    }
    if (!formData.range || Number(formData.range) <= 0) {
      setFieldError('range', 'Please select salary range.');
      return;
    }
    if (!formData.expertise || Number(formData.expertise) <= 0) {
      setFieldError('expertise', 'Please select expertise level.');
      return;
    }
    if (!formData.english || Number(formData.english) <= 0) {
      setFieldError('english', 'Please select English fluency.');
      return;
    }
    if (formData.minSalary === '' || formData.minSalary === null || Number(formData.minSalary) < 1) {
      setFieldError('minSalary', 'Please fill out this field.');
      return;
    }
    if (formData.maxSalary === '' || formData.maxSalary === null || Number(formData.maxSalary) < 1) {
      setFieldError('maxSalary', 'Please fill out this field.');
      return;
    }
    if (Number(formData.maxSalary) < Number(formData.minSalary)) {
      setFieldError('maxSalary', 'Maximum salary must be greater than minimum salary.');
      return;
    }
    const exp = Number(formData.experience);
    if (formData.experience === '' || formData.experience === null || !Number.isFinite(exp)) {
      setFieldError('experience', 'Please enter years of experience.');
      return;
    }
    if (exp < 0) {
      setFieldError('experience', 'Years of experience must be 0 or greater.');
      return;
    }
    if (!formData.endedAt) {
      setFieldError('endedAt', 'Please select an application deadline.');
      return;
    }

    const deadline = new Date(formData.endedAt);
    const minDeadline = new Date(Date.now() + 24 * 60 * 60 * 1000);
    if (deadline < minDeadline) {
      setFieldError('endedAt', 'Application deadline must be at least 1 day from now.');
      return;
    }

    const responsibilities = parseLines(formData.responsibilitiesText);
    const requiredSkills = parseLines(formData.requiredSkillsText);
    const benefits = parseLines(formData.benefitsText);

    if (responsibilities.length === 0) {
      setFieldError('responsibilitiesText', 'Please enter at least one responsibility.');
      return;
    }
    if (requiredSkills.length === 0) {
      setFieldError('requiredSkillsText', 'Please enter at least one required skill text.');
      return;
    }
    if (benefits.length === 0) {
      setFieldError('benefitsText', 'Please enter at least one benefit.');
      return;
    }
    if (formData.skillIds.length === 0) {
      setSkillsError('Please select at least one skill.');
      setError('');
      setFieldErrors({});
      setTimeout(() => scrollToError('#skills-section'), 50);
      return;
    }

    try {

      const payload = {
        name: formData.name,
        description: formData.description,
        range: Number(formData.range),
        minSalary: Number(formData.minSalary),
        maxSalary: Number(formData.maxSalary),
        expertise: Number(formData.expertise),
        jobType: Number(formData.jobType),
        english: Number(formData.english),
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
        range: '',
        minSalary: '',
        maxSalary: '',
        expertise: '',
        jobType: '',
        english: '',
        experience: '',
        categoryId: '',
        endedAt: '',
        benefitsText: '',
        requiredSkillsText: '',
        responsibilitiesText: '',
        skillIds: [],
      });
    } catch (err) {
      const msg = err.message || 'Post job failed.';
      const friendlyMsg = mapJobError(msg);
      setFieldErrors({});
      if ((msg || '').toLowerCase().includes('skill')) {
        setSkillsError(friendlyMsg);
        setError('');
        setTimeout(() => scrollToError('#skills-section'), 50);
      } else {
        setError(friendlyMsg);
        setSkillsError('');
        setTimeout(() => scrollToError('#post-job-error'), 50);
      }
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

  const listInputHint = 'Each line = one list item. Enter one item per line.';
  const respCount = parseLines(formData.responsibilitiesText).length;
  const skillsTextCount = parseLines(formData.requiredSkillsText).length;
  const benefitsCount = parseLines(formData.benefitsText).length;

  return (
    <div>
      <h2 className="mb-4 fw-600">Post a New Job</h2>

      {error && (
        <div id="post-job-error" className="alert alert-danger alert-dismissible fade show d-flex align-items-center mb-3" role="alert">
          <i className="bi bi-exclamation-circle me-2"></i>
          <span>{error}</span>
          <button type="button" className="btn-close ms-auto" onClick={() => setError('')} aria-label="Close"></button>
        </div>
      )}
      {success && (
        <div className="alert alert-success alert-dismissible fade show d-flex align-items-center mb-3" role="alert">
          <i className="bi bi-check-circle me-2"></i>
          <span>{success}</span>
          <button type="button" className="btn-close ms-auto" onClick={() => setSuccess('')} aria-label="Close"></button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-4 d-flex align-items-center gap-2">
              <i className="bi bi-briefcase-fill text-success"></i>
              Job Details
            </h5>
            <div className="row">
              <div id="field-name" className="col-md-8 mb-3">
                <label className="form-label fw-500">Job Title*</label>
                <input className={`form-control ${fieldErrors.name ? 'is-invalid' : ''}`} name="name" placeholder="e.g. Senior Software Engineer" value={formData.name} onChange={handleChange} />
                {fieldErrors.name && <div className="text-danger small mt-1">{fieldErrors.name}</div>}
              </div>
              <div id="field-categoryId" className="col-md-4 mb-3">
                <label className="form-label fw-500">Category*</label>
                <select className={`form-select ${fieldErrors.categoryId ? 'is-invalid' : ''}`} name="categoryId" value={formData.categoryId ?? ''} onChange={handleChange}>
                  <option value="" disabled>Select category</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                {fieldErrors.categoryId && <div className="text-danger small mt-1">{fieldErrors.categoryId}</div>}
              </div>
              <div id="field-description" className="col-12 mb-3">
                <label className="form-label fw-500">Description*</label>
                <textarea className={`form-control ${fieldErrors.description ? 'is-invalid' : ''}`} rows="4" name="description" placeholder="Describe the role and requirements in detail... (min. 10 characters)" value={formData.description} onChange={handleChange} />
                {fieldErrors.description && <div className="text-danger small mt-1">{fieldErrors.description}</div>}
              </div>
              <div id="field-jobType" className="col-md-4 mb-3">
                <label className="form-label fw-500">Job Type*</label>
                <select className={`form-select ${fieldErrors.jobType ? 'is-invalid' : ''}`} name="jobType" value={formData.jobType ?? ''} onChange={handleChange}>
                  <option value="" disabled>Select job type</option>
                  <option value={1}>Full Time</option>
                  <option value={2}>Part Time</option>
                  <option value={3}>Hourly Contract</option>
                  <option value={4}>Fixed Price</option>
                </select>
                {fieldErrors.jobType && <div className="text-danger small mt-1">{fieldErrors.jobType}</div>}
              </div>
              <div id="field-range" className="col-md-4 mb-3">
                <label className="form-label fw-500">Salary Range*</label>
                <select className={`form-select ${fieldErrors.range ? 'is-invalid' : ''}`} name="range" value={formData.range ?? ''} onChange={handleChange}>
                  <option value="" disabled>Select salary range</option>
                  <option value={1}>Daily</option>
                  <option value={2}>Weekly</option>
                  <option value={3}>Monthly</option>
                  <option value={4}>Yearly</option>
                </select>
                {fieldErrors.range && <div className="text-danger small mt-1">{fieldErrors.range}</div>}
              </div>
              <div id="field-expertise" className="col-md-4 mb-3">
                <label className="form-label fw-500">Expertise*</label>
                <select className={`form-select ${fieldErrors.expertise ? 'is-invalid' : ''}`} name="expertise" value={formData.expertise ?? ''} onChange={handleChange}>
                  <option value="" disabled>Select expertise level</option>
                  <option value={1}>No Experience</option>
                  <option value={2}>Intermediate</option>
                  <option value={3}>Expert</option>
                </select>
                {fieldErrors.expertise && <div className="text-danger small mt-1">{fieldErrors.expertise}</div>}
              </div>
              <div id="field-english" className="col-md-4 mb-3">
                <label className="form-label fw-500">English Fluency*</label>
                <select className={`form-select ${fieldErrors.english ? 'is-invalid' : ''}`} name="english" value={formData.english ?? ''} onChange={handleChange}>
                  <option value="" disabled>Select English level</option>
                  <option value={1}>Basic</option>
                  <option value={2}>Conversational</option>
                  <option value={3}>Fluent</option>
                  <option value={4}>Native</option>
                </select>
                {fieldErrors.english && <div className="text-danger small mt-1">{fieldErrors.english}</div>}
              </div>
              <div id="field-minSalary" className="col-md-4 mb-3">
                <label className="form-label fw-500">Minimum Salary*</label>
                <input type="number" className={`form-control ${fieldErrors.minSalary ? 'is-invalid' : ''}`} name="minSalary" placeholder="500" value={formData.minSalary} onChange={handleChange} min={1} />
                {fieldErrors.minSalary && <div className="text-danger small mt-1">{fieldErrors.minSalary}</div>}
              </div>
              <div id="field-maxSalary" className="col-md-4 mb-3">
                <label className="form-label fw-500">Maximum Salary*</label>
                <input type="number" className={`form-control ${fieldErrors.maxSalary ? 'is-invalid' : ''}`} name="maxSalary" placeholder="2000" value={formData.maxSalary} onChange={handleChange} min={1} />
                {fieldErrors.maxSalary && <div className="text-danger small mt-1">{fieldErrors.maxSalary}</div>}
              </div>
              <div id="field-experience" className="col-md-4 mb-3">
                <label className="form-label fw-500">Years of Experience*</label>
                <input type="number" className={`form-control ${fieldErrors.experience ? 'is-invalid' : ''}`} name="experience" placeholder="0" value={formData.experience} onChange={handleChange} onBlur={validateExperience} min={0} />
                {fieldErrors.experience && <div className="text-danger small mt-1">{fieldErrors.experience}</div>}
              </div>
              <div id="field-endedAt" className="col-md-6 mb-0">
                <label className="form-label fw-500">Application Deadline*</label>
                <input type="datetime-local" className={`form-control ${fieldErrors.endedAt ? 'is-invalid' : ''}`} name="endedAt" value={formData.endedAt} onChange={handleChange} />
                {fieldErrors.endedAt && <div className="text-danger small mt-1">{fieldErrors.endedAt}</div>}
                <small className="text-muted">Must be at least 1 day from now.</small>
              </div>
            </div>
          </div>
        </div>

        <div id="skills-section" className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-4 d-flex align-items-center gap-2">
              <i className="bi bi-tags-fill text-success"></i>
              Skills
            </h5>
            {skillsError && <div className="text-danger small mb-2">{skillsError}</div>}
            <p className="text-muted small mb-3">Select at least one skill.</p>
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
            <h5 className="mb-4 d-flex align-items-center gap-2">
              <i className="bi bi-list-check text-success"></i>
              Responsibilities / Requirements / Benefits
            </h5>
            <p className="text-muted small mb-4">{listInputHint}</p>
            <div id="field-responsibilitiesText" className="mb-4">
              <label className="form-label fw-500">Responsibilities*</label>
              <textarea className={`form-control font-monospace ${fieldErrors.responsibilitiesText ? 'is-invalid' : ''}`} rows="5" name="responsibilitiesText" placeholder={'1. Write and review code\n2. Collaborate with the team\n3. Prepare technical documentation'} value={formData.responsibilitiesText} onChange={handleChange} style={{ lineHeight: 1.6 }} />
              {fieldErrors.responsibilitiesText && <div className="text-danger small mt-1">{fieldErrors.responsibilitiesText}</div>}
              <small className="text-muted">{respCount} item{respCount !== 1 ? 's' : ''}</small>
            </div>
            <div id="field-requiredSkillsText" className="mb-4">
              <label className="form-label fw-500">Required Skills Text*</label>
              <textarea className={`form-control font-monospace ${fieldErrors.requiredSkillsText ? 'is-invalid' : ''}`} rows="5" name="requiredSkillsText" placeholder={'1. JavaScript / React\n2. REST API\n3. Git'} value={formData.requiredSkillsText} onChange={handleChange} style={{ lineHeight: 1.6 }} />
              {fieldErrors.requiredSkillsText && <div className="text-danger small mt-1">{fieldErrors.requiredSkillsText}</div>}
              <small className="text-muted">{skillsTextCount} item{skillsTextCount !== 1 ? 's' : ''}</small>
            </div>
            <div id="field-benefitsText" className="mb-0">
              <label className="form-label fw-500">Benefits*</label>
              <textarea className={`form-control font-monospace ${fieldErrors.benefitsText ? 'is-invalid' : ''}`} rows="5" name="benefitsText" placeholder={'1. Remote work\n2. Health insurance\n3. Training programs'} value={formData.benefitsText} onChange={handleChange} style={{ lineHeight: 1.6 }} />
              {fieldErrors.benefitsText && <div className="text-danger small mt-1">{fieldErrors.benefitsText}</div>}
              <small className="text-muted">{benefitsCount} item{benefitsCount !== 1 ? 's' : ''}</small>
            </div>
          </div>
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-success btn-lg px-4" disabled={saving}>
            {saving ? 'Posting...' : 'Post Job'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SubmitJob;
