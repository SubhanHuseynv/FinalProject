import React, { useEffect, useMemo, useState } from 'react';
import { getProfileIdsFromToken } from '../../api/authService';
import { API_BASE } from '../../api/config';
import { authFetch } from '../../api/api';
import { extractApiErrorMessage, parseApiValidationErrors } from '../../api/errorUtils';

const CandidateResume = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [educationErrors, setEducationErrors] = useState({});
  const [experienceErrors, setExperienceErrors] = useState({});

  const clearFieldError = (field) => {
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };
  const clearEducationError = (field) => {
    setEducationErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };
  const clearExperienceError = (field) => {
    setExperienceErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };
  const scrollToError = (selector) => {
    const scroll = () => {
      const el = typeof selector === 'string' ? document.querySelector(selector) : selector;
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };
    requestAnimationFrame(() => requestAnimationFrame(scroll));
  };
  const [uploadingCv, setUploadingCv] = useState(false);
  const [settingPrimaryCvId, setSettingPrimaryCvId] = useState(null);
  const [deletingCvId, setDeletingCvId] = useState(null);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState('');
  const [resumeId, setResumeId] = useState(null);
  const [schools, setSchools] = useState([]);

  const [resume, setResume] = useState({
    id: null,
    email: '',
    number: '',
    links: [],
    overview: '',
    getCV: [],
    getExperience: [],
    getEducation: []
  });

  const [formData, setFormData] = useState({
    number: '',
    linksText: '',
    overview: ''
  });
  const [educationForm, setEducationForm] = useState({
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    description: '',
    schoolId: ''
  });
  const [experienceForm, setExperienceForm] = useState({
    title: '',
    company: '',
    description: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
    isRemote: false
  });
  const [editingEducationId, setEditingEducationId] = useState(null);
  const [editingExperienceId, setEditingExperienceId] = useState(null);
  const [savingEducation, setSavingEducation] = useState(false);
  const [savingExperience, setSavingExperience] = useState(false);
  const [deletingEducationId, setDeletingEducationId] = useState(null);
  const [deletingExperienceId, setDeletingExperienceId] = useState(null);

  const primaryCv = useMemo(
    () => resume.getCV?.find((cv) => cv.isPrimary) ?? resume.getCV?.[0] ?? null,
    [resume.getCV]
  );

  useEffect(() => {
    fetchResumeData();
  }, []);

  const fetchResumeData = async () => {
    setLoading(true);
    setError(null);
    try {
      const { candidateId } = getProfileIdsFromToken();
      if (!candidateId) {
        setError('Candidate profile claim not found. Please log in again.');
        return;
      }

      const profileRes = await authFetch(`/Candidate/profile/${candidateId}`, {}, { logoutOnAuthFailure: false });

      if (!profileRes.ok) {
        const errText = await profileRes.text();
        setError(extractApiErrorMessage(errText, 'Failed to load candidate profile.', profileRes.status));
        return;
      }

      const profileData = await profileRes.json();
      const resolvedResumeId = profileData.resumeId;
      if (!resolvedResumeId) {
        setError('Resume ID not found for this candidate.');
        return;
      }
      setResumeId(resolvedResumeId);

      const resumeRes = await authFetch(`/Resume/${resolvedResumeId}`, {}, { logoutOnAuthFailure: false });

      if (!resumeRes.ok) {
        const errText = await resumeRes.text();
        setError(extractApiErrorMessage(errText, 'Failed to load resume.', resumeRes.status));
        return;
      }

      const resumeData = await resumeRes.json();
      setResume(resumeData);
      setFormData({
        number: resumeData.number || '',
        linksText: (resumeData.links || []).join('\n'),
        overview: resumeData.overview || ''
      });

      // Schools endpoint is public; fetch without auth to avoid token-refresh side effects.
      try {
        const schoolsRes = await fetch(`${API_BASE}/Schools?page=1&take=300`);
        if (schoolsRes.ok) {
          const schoolsData = await schoolsRes.json();
          setSchools(Array.isArray(schoolsData) ? schoolsData : []);
        } else {
          setSchools([]);
        }
      } catch {
        setSchools([]);
      }
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'number') clearFieldError('number');
    if (name === 'linksText') clearFieldError('linksText');
    if (name === 'overview') clearFieldError('overview');
  };

  const preventEnterSubmit = (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
    }
  };

  const handleEducationChange = (e) => {
    const { name, value } = e.target;
    setEducationForm((prev) => ({ ...prev, [name]: value }));
    if (['degree', 'field', 'startDate', 'endDate', 'description', 'schoolId'].includes(name)) {
      clearEducationError(name);
    }
  };

  const handleExperienceChange = (e) => {
    const { name, value, type, checked } = e.target;
    setExperienceForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
      ...(name === 'isCurrent' && checked ? { endDate: '' } : {})
    }));
    if (['title', 'company', 'startDate', 'endDate', 'description'].includes(name)) {
      clearExperienceError(name);
    }
  };

  const resetEducationForm = () => {
    setEducationForm({
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      description: '',
      schoolId: ''
    });
    setEditingEducationId(null);
    setEducationErrors({});
  };

  const resetExperienceForm = () => {
    setExperienceForm({
      title: '',
      company: '',
      description: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      isRemote: false
    });
    setEditingExperienceId(null);
    setExperienceErrors({});
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!resumeId) return;

    setSaving(true);
    setError(null);
    setSuccess('');
    setFieldErrors({});

    try {
      const payload = {
        number: formData.number.trim(),
        links: formData.linksText
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean),
        overview: formData.overview
      };

      const res = await authFetch(`/Resume/${resumeId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      }, { logoutOnAuthFailure: false });

      if (!res.ok) {
        const errText = await res.text();
        const { fieldErrors: apiFieldErrors } = parseApiValidationErrors(errText);
        if (Object.keys(apiFieldErrors).length > 0) {
          const mapped = { ...apiFieldErrors };
          if (mapped.links) {
            mapped.linksText = mapped.links;
            delete mapped.links;
          }
          setFieldErrors(mapped);
          const firstKey = Object.keys(mapped)[0];
          scrollToError(`#field-${firstKey}`);
        } else {
          setError(extractApiErrorMessage(errText, 'Failed to update resume.', res.status));
        }
        return;
      }

      setFieldErrors({});
      setSuccess('Resume updated successfully.');
      await fetchResumeData();
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setSaving(false);
    }
  };

  const handleCvUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!resumeId) {
      setError('Resume ID not found.');
      return;
    }

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setError('Only PDF files are allowed.');
      return;
    }

    setUploadingCv(true);
    setError(null);
    setSuccess('');

    try {
      const form = new FormData();
      form.append('CVs', file);
      form.append('ResumeId', String(resumeId));

      const res = await authFetch('/CVs', {
        method: 'POST',
        body: form
      }, { logoutOnAuthFailure: false });

      if (!res.ok) {
        const errText = await res.text();
        setError(extractApiErrorMessage(errText, 'Failed to upload CV.', res.status));
        return;
      }

      setSuccess('CV uploaded successfully.');
      await fetchResumeData();
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setUploadingCv(false);
      e.target.value = '';
    }
  };

  const handleSetPrimaryCv = async (cvId) => {
    if (!cvId) return;
    setSettingPrimaryCvId(cvId);
    setError(null);
    setSuccess('');

    try {
      const form = new FormData();
      form.append('IsPrimary', 'true');

      const res = await authFetch(`/CVs/${cvId}`, {
        method: 'PUT',
        body: form
      }, { logoutOnAuthFailure: false });

      if (!res.ok) {
        const errText = await res.text();
        setError(extractApiErrorMessage(errText, 'Failed to set primary CV.', res.status));
        return;
      }

      setSuccess('Primary CV updated successfully.');
      await fetchResumeData();
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setSettingPrimaryCvId(null);
    }
  };

  const handleDeleteCv = async (cvId) => {
    if (!cvId) return;
    if (!window.confirm('Are you sure you want to delete this CV?')) return;

    setDeletingCvId(cvId);
    setError(null);
    setSuccess('');

    try {
      const res = await authFetch(`/CVs/${cvId}`, {
        method: 'DELETE'
      }, { logoutOnAuthFailure: false });

      if (!res.ok) {
        const errText = await res.text();
        setError(extractApiErrorMessage(errText, 'Failed to delete CV.', res.status));
        return;
      }

      setSuccess('CV deleted successfully.');
      await fetchResumeData();
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setDeletingCvId(null);
    }
  };

  const handleEditEducation = (edu) => {
    setEducationForm({
      degree: edu.degree || '',
      field: edu.field || '',
      startDate: edu.startDate || '',
      endDate: edu.endDate || '',
      description: edu.description || '',
      schoolId: edu.schoolId ? String(edu.schoolId) : ''
    });
    setEditingEducationId(edu.id);
  };

  const handleSaveEducation = async () => {
    if (!resumeId) return;
    const eduErrs = {};
    if (!educationForm.field.trim()) eduErrs.field = 'Field is required.';
    if (!educationForm.schoolId) eduErrs.schoolId = 'School is required.';
    if (!educationForm.startDate) eduErrs.startDate = 'Start date is required.';
    if (!educationForm.endDate) eduErrs.endDate = 'End date is required.';
    if (educationForm.startDate && educationForm.endDate && educationForm.endDate <= educationForm.startDate) {
      eduErrs.endDate = 'End date must be after start date.';
    }
    if (Object.keys(eduErrs).length > 0) {
      setEducationErrors(eduErrs);
      const firstKey = Object.keys(eduErrs)[0];
      scrollToError(`#field-edu-${firstKey}`);
      return;
    }

    setSavingEducation(true);
    setError(null);
    setSuccess('');
    setEducationErrors({});
    try {
      const form = new FormData();
      form.append('Degree', educationForm.degree || '');
      form.append('Field', educationForm.field.trim());
      form.append('StartDate', educationForm.startDate);
      form.append('EndDate', educationForm.endDate);
      form.append('Description', educationForm.description || '');
      form.append('SchoolId', educationForm.schoolId);
      if (!editingEducationId) {
        form.append('ResumeId', String(resumeId));
      }

      const endpoint = editingEducationId ? `/Education/${editingEducationId}` : '/Education';
      const method = editingEducationId ? 'PUT' : 'POST';

      const res = await authFetch(endpoint, { method, body: form }, { logoutOnAuthFailure: false });
      if (!res.ok) {
        const errText = await res.text();
        const { fieldErrors: apiFieldErrors } = parseApiValidationErrors(errText);
        if (Object.keys(apiFieldErrors).length > 0) {
          const mapped = {};
          const fieldMap = {
            Field: 'field', SchoolId: 'schoolId', StartDate: 'startDate', EndDate: 'endDate',
            Degree: 'degree', Description: 'description',
            PutEducationDto: 'endDate', PostEducationDto: 'endDate'
          };
          const knownFields = ['field', 'schoolId', 'startDate', 'endDate', 'degree', 'description'];
          for (const [k, v] of Object.entries(apiFieldErrors)) {
            let targetField = fieldMap[k];
            if (!targetField && k) {
              targetField = k.charAt(0).toLowerCase() + k.slice(1);
              if (!knownFields.includes(targetField) && /date/i.test(String(v))) targetField = 'endDate';
              else if (!knownFields.includes(targetField)) targetField = null;
            }
            if (targetField) mapped[targetField] = v;
          }
          setEducationErrors(mapped);
          const firstKey = Object.keys(mapped)[0];
          scrollToError(`#field-edu-${firstKey}`);
        } else {
          setError(extractApiErrorMessage(errText, 'Failed to save education.', res.status));
        }
        return;
      }

      setSuccess(editingEducationId ? 'Education updated successfully.' : 'Education added successfully.');
      resetEducationForm();
      await fetchResumeData();
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setSavingEducation(false);
    }
  };

  const handleDeleteEducation = async (educationId) => {
    if (!educationId) return;
    if (!window.confirm('Delete this education item?')) return;

    setDeletingEducationId(educationId);
    setError(null);
    setSuccess('');
    try {
      const res = await authFetch(`/Education/${educationId}`, { method: 'DELETE' }, { logoutOnAuthFailure: false });
      if (!res.ok) {
        const errText = await res.text();
        setError(extractApiErrorMessage(errText, 'Failed to delete education.', res.status));
        return;
      }

      setSuccess('Education deleted successfully.');
      if (editingEducationId === educationId) resetEducationForm();
      await fetchResumeData();
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setDeletingEducationId(null);
    }
  };

  const handleEditExperience = (exp) => {
    setExperienceForm({
      title: exp.title || '',
      company: exp.company || '',
      description: exp.description || '',
      startDate: exp.startDate || '',
      endDate: exp.endDate || '',
      isCurrent: !!exp.isCurrent,
      isRemote: !!exp.isRemote
    });
    setEditingExperienceId(exp.id);
  };

  const handleSaveExperience = async () => {
    if (!resumeId) return;
    const expErrs = {};
    if (!experienceForm.title.trim()) expErrs.title = 'Title is required.';
    if (!experienceForm.company.trim()) expErrs.company = 'Company is required.';
    if (!experienceForm.startDate) expErrs.startDate = 'Start date is required.';
    if (!experienceForm.isCurrent && !experienceForm.endDate) expErrs.endDate = 'End date is required when current is not selected.';
    if (Object.keys(expErrs).length > 0) {
      setExperienceErrors(expErrs);
      scrollToError('#field-exp-title');
      return;
    }

    setSavingExperience(true);
    setError(null);
    setSuccess('');
    setExperienceErrors({});
    try {
      const payload = {
        title: experienceForm.title.trim(),
        company: experienceForm.company.trim(),
        description: experienceForm.description || '',
        startDate: experienceForm.startDate,
        endDate: experienceForm.isCurrent ? null : (experienceForm.endDate || null),
        isCurrent: experienceForm.isCurrent,
        isRemote: experienceForm.isRemote,
        ...(editingExperienceId ? {} : { resumeId })
      };

      const endpoint = editingExperienceId ? `/Experiences/${editingExperienceId}` : '/Experiences';
      const method = editingExperienceId ? 'PUT' : 'POST';

      const res = await authFetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }, { logoutOnAuthFailure: false });

      if (!res.ok) {
        const errText = await res.text();
        const { fieldErrors: apiFieldErrors } = parseApiValidationErrors(errText);
        if (Object.keys(apiFieldErrors).length > 0) {
          const mapped = {};
          const fieldMap = { Title: 'title', Company: 'company', StartDate: 'startDate', EndDate: 'endDate', Description: 'description' };
          for (const [k, v] of Object.entries(apiFieldErrors)) {
            const key = fieldMap[k] || k.charAt(0).toLowerCase() + k.slice(1);
            mapped[key] = v;
          }
          setExperienceErrors(mapped);
          const firstKey = Object.keys(mapped)[0];
          scrollToError(`#field-exp-${firstKey}`);
        } else {
          setError(extractApiErrorMessage(errText, 'Failed to save experience.', res.status));
        }
        return;
      }

      setSuccess(editingExperienceId ? 'Experience updated successfully.' : 'Experience added successfully.');
      resetExperienceForm();
      await fetchResumeData();
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setSavingExperience(false);
    }
  };

  const handleDeleteExperience = async (experienceId) => {
    if (!experienceId) return;
    if (!window.confirm('Delete this experience item?')) return;

    setDeletingExperienceId(experienceId);
    setError(null);
    setSuccess('');
    try {
      const res = await authFetch(`/Experiences/${experienceId}`, { method: 'DELETE' }, { logoutOnAuthFailure: false });
      if (!res.ok) {
        const errText = await res.text();
        setError(extractApiErrorMessage(errText, 'Failed to delete experience.', res.status));
        return;
      }

      setSuccess('Experience deleted successfully.');
      if (editingExperienceId === experienceId) resetExperienceForm();
      await fetchResumeData();
    } catch (err) {
      setError(
        err?.message === 'Session expired'
          ? 'Session expired. Please log in again.'
          : `Network error: ${err.message}`
      );
    } finally {
      setDeletingExperienceId(null);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    return dateStr;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '350px' }}>
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4">CV / Resume</h2>

      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

      {success && (
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          {success}
          <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
        </div>
      )}

      <form onSubmit={handleSave} onKeyDown={preventEnterSubmit}>
        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-3">CV File</h5>

            <div className="border rounded p-3 mb-3 d-flex justify-content-between align-items-center">
              <span className="text-truncate me-3">
                {primaryCv?.fileName ?? primaryCv?.cvs ?? 'No CV uploaded yet'}
              </span>
              {(primaryCv?.url ?? primaryCv?.cvs) && (
                <a
                  href={String(primaryCv.url ?? '').startsWith('http') ? primaryCv.url : `${API_BASE}/assets/cvs/${primaryCv.cvs}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-sm btn-outline-success"
                >
                  View
                </a>
              )}
            </div>

            <input
              type="file"
              className="form-control"
              accept=".pdf"
              onChange={handleCvUpload}
              disabled={uploadingCv}
            />
            <small className="text-muted">
              Upload only PDF (max 3MB). {uploadingCv ? 'Uploading...' : ''}
            </small>

            <hr className="my-4" />
            <h6 className="mb-3">All Uploaded CVs</h6>
            {(resume.getCV || []).length === 0 ? (
              <p className="text-muted mb-0">No CV uploaded yet.</p>
            ) : (
              <div className="d-flex flex-column gap-2">
                {resume.getCV.map((cv) => {
                  const cvHref = String(cv.url ?? '').startsWith('http') ? cv.url : `${API_BASE}/assets/cvs/${cv.cvs}`;
                  const cvLabel = cv.fileName ?? cv.cvs ?? 'CV';
                  return (
                  <div
                    key={cv.id}
                    className="border rounded p-2 d-flex align-items-center justify-content-between gap-2"
                  >
                    <div className="d-flex align-items-center gap-2 text-break">
                      <span>{cvLabel}</span>
                      {cv.isPrimary && <span className="badge bg-success">Primary</span>}
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <a
                        href={cvHref}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-outline-success"
                      >
                        View
                      </a>
                      <button
                        type="button"
                        className="btn btn-sm btn-success"
                        disabled={cv.isPrimary || settingPrimaryCvId === cv.id || deletingCvId === cv.id}
                        onClick={() => handleSetPrimaryCv(cv.id)}
                      >
                        {settingPrimaryCvId === cv.id ? 'Setting...' : cv.isPrimary ? 'Primary' : 'Set as Primary'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        disabled={deletingCvId === cv.id || settingPrimaryCvId === cv.id}
                        onClick={() => handleDeleteCv(cv.id)}
                      >
                        {deletingCvId === cv.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-3">Contact & Overview</h5>

            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input className="form-control bg-light" value={resume.email || ''} disabled />
              </div>
              <div className="col-md-6 mb-3" id="field-number">
                <label className="form-label">Phone Number</label>
                <input
                  className={`form-control ${fieldErrors.number ? 'is-invalid' : ''}`}
                  name="number"
                  value={formData.number}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                />
                {fieldErrors.number && (
                  <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                    {fieldErrors.number}
                    <button type="button" className="btn-close btn-close-sm" onClick={() => clearFieldError('number')}></button>
                  </div>
                )}
              </div>
              <div className="col-12 mb-3" id="field-linksText">
                <label className="form-label">Links (one per line)</label>
                <textarea
                  className={`form-control ${fieldErrors.linksText ? 'is-invalid' : ''}`}
                  rows="3"
                  name="linksText"
                  value={formData.linksText}
                  onChange={handleChange}
                  placeholder="https://linkedin.com/in/yourprofile"
                />
                {fieldErrors.linksText && (
                  <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                    {fieldErrors.linksText}
                    <button type="button" className="btn-close btn-close-sm" onClick={() => clearFieldError('linksText')}></button>
                  </div>
                )}
              </div>
              <div className="col-12" id="field-overview">
                <label className="form-label">Overview</label>
                <textarea
                  className={`form-control ${fieldErrors.overview ? 'is-invalid' : ''}`}
                  rows="4"
                  name="overview"
                  value={formData.overview}
                  onChange={handleChange}
                  placeholder="Write a brief summary about your professional experience..."
                />
                {fieldErrors.overview && (
                  <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                    {fieldErrors.overview}
                    <button type="button" className="btn-close btn-close-sm" onClick={() => clearFieldError('overview')}></button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-3">Education</h5>
            <div className="border rounded p-3 mb-3">
              <div className="row">
                <div className="col-md-4 mb-2" id="field-edu-degree">
                  <label className="form-label">Degree</label>
                  <input className={`form-control ${educationErrors.degree ? 'is-invalid' : ''}`} name="degree" value={educationForm.degree} onChange={handleEducationChange} />
                  {educationErrors.degree && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {educationErrors.degree}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearEducationError('degree')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-4 mb-2" id="field-edu-field">
                  <label className="form-label">Field *</label>
                  <input className={`form-control ${educationErrors.field ? 'is-invalid' : ''}`} name="field" value={educationForm.field} onChange={handleEducationChange} />
                  {educationErrors.field && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {educationErrors.field}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearEducationError('field')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-4 mb-2" id="field-edu-schoolId">
                  <label className="form-label">School *</label>
                  <select
                    className={`form-select ${educationErrors.schoolId ? 'is-invalid' : ''}`}
                    name="schoolId"
                    value={educationForm.schoolId}
                    onChange={handleEducationChange}
                  >
                    <option value="" disabled>Select School</option>
                    {schools.map((school) => (
                      <option key={school.id} value={school.id}>
                        {school.name}
                      </option>
                    ))}
                  </select>
                  {educationErrors.schoolId && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {educationErrors.schoolId}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearEducationError('schoolId')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-4 mb-2" id="field-edu-startDate">
                  <label className="form-label">Start Date *</label>
                  <input
                    type="date"
                    className={`form-control ${educationErrors.startDate ? 'is-invalid' : ''}`}
                    name="startDate"
                    value={educationForm.startDate}
                    onChange={handleEducationChange}
                  />
                  {educationErrors.startDate && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {educationErrors.startDate}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearEducationError('startDate')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-4 mb-2" id="field-edu-endDate">
                  <label className="form-label">End Date *</label>
                  <input
                    type="date"
                    className={`form-control ${educationErrors.endDate ? 'is-invalid' : ''}`}
                    name="endDate"
                    value={educationForm.endDate}
                    onChange={handleEducationChange}
                  />
                  {educationErrors.endDate && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {educationErrors.endDate}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearEducationError('endDate')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-12 mb-2" id="field-edu-description">
                  <label className="form-label">Description</label>
                  <textarea
                    className={`form-control ${educationErrors.description ? 'is-invalid' : ''}`}
                    rows="2"
                    name="description"
                    value={educationForm.description}
                    onChange={handleEducationChange}
                  />
                  {educationErrors.description && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {educationErrors.description}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearEducationError('description')}></button>
                    </div>
                  )}
                </div>
              </div>
              <div className="d-flex gap-2">
                <button type="button" className="btn btn-sm btn-success" disabled={savingEducation} onClick={handleSaveEducation}>
                  {savingEducation ? 'Saving...' : editingEducationId ? 'Update Education' : 'Add Education'}
                </button>
                {editingEducationId && (
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={resetEducationForm}>
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>

            {(resume.getEducation || []).length === 0 ? (
              <p className="text-muted mb-0">No education entries found.</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {resume.getEducation.map((edu) => (
                  <div key={edu.id} className="border rounded p-3">
                    <h6 className="mb-1">{edu.degree} - {edu.field}</h6>
                    <div className="text-muted small mb-1">{edu.schoolName}</div>
                    <div className="text-muted small mb-2">
                      {formatDate(edu.startDate)} - {formatDate(edu.endDate)}
                    </div>
                    <p className="mb-0">{edu.description}</p>
                    <div className="d-flex gap-2 mt-2">
                      <button type="button" className="btn btn-sm btn-outline-success" onClick={() => handleEditEducation(edu)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        disabled={deletingEducationId === edu.id}
                        onClick={() => handleDeleteEducation(edu.id)}
                      >
                        {deletingEducationId === edu.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">
            <h5 className="mb-3">Work Experience</h5>
            <div className="border rounded p-3 mb-3">
              <div className="row">
                <div className="col-md-4 mb-2" id="field-exp-title">
                  <label className="form-label">Title *</label>
                  <input className={`form-control ${experienceErrors.title ? 'is-invalid' : ''}`} name="title" value={experienceForm.title} onChange={handleExperienceChange} />
                  {experienceErrors.title && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {experienceErrors.title}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearExperienceError('title')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-4 mb-2" id="field-exp-company">
                  <label className="form-label">Company *</label>
                  <input className={`form-control ${experienceErrors.company ? 'is-invalid' : ''}`} name="company" value={experienceForm.company} onChange={handleExperienceChange} />
                  {experienceErrors.company && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {experienceErrors.company}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearExperienceError('company')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-4 mb-2" id="field-exp-startDate">
                  <label className="form-label">Start Date *</label>
                  <input
                    type="date"
                    className={`form-control ${experienceErrors.startDate ? 'is-invalid' : ''}`}
                    name="startDate"
                    value={experienceForm.startDate}
                    onChange={handleExperienceChange}
                  />
                  {experienceErrors.startDate && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {experienceErrors.startDate}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearExperienceError('startDate')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-4 mb-2" id="field-exp-endDate">
                  <label className="form-label">End Date</label>
                  <input
                    type="date"
                    className={`form-control ${experienceErrors.endDate ? 'is-invalid' : ''}`}
                    name="endDate"
                    value={experienceForm.endDate}
                    onChange={handleExperienceChange}
                    disabled={experienceForm.isCurrent}
                  />
                  {experienceErrors.endDate && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {experienceErrors.endDate}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearExperienceError('endDate')}></button>
                    </div>
                  )}
                </div>
                <div className="col-md-4 mb-2 d-flex align-items-center gap-3 pt-4">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="isCurrent"
                      name="isCurrent"
                      checked={experienceForm.isCurrent}
                      onChange={handleExperienceChange}
                    />
                    <label className="form-check-label" htmlFor="isCurrent">Current</label>
                  </div>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="isRemote"
                      name="isRemote"
                      checked={experienceForm.isRemote}
                      onChange={handleExperienceChange}
                    />
                    <label className="form-check-label" htmlFor="isRemote">Remote</label>
                  </div>
                </div>
                <div className="col-md-12 mb-2" id="field-exp-description">
                  <label className="form-label">Description *</label>
                  <textarea
                    className={`form-control ${experienceErrors.description ? 'is-invalid' : ''}`}
                    rows="2"
                    name="description"
                    value={experienceForm.description}
                    onChange={handleExperienceChange}
                  />
                  {experienceErrors.description && (
                    <div className="alert alert-danger alert-dismissible fade show field-error-inline mt-1 py-2" role="alert">
                      {experienceErrors.description}
                      <button type="button" className="btn-close btn-close-sm" onClick={() => clearExperienceError('description')}></button>
                    </div>
                  )}
                </div>
              </div>
              <div className="d-flex gap-2">
                <button type="button" className="btn btn-sm btn-success" disabled={savingExperience} onClick={handleSaveExperience}>
                  {savingExperience ? 'Saving...' : editingExperienceId ? 'Update Experience' : 'Add Experience'}
                </button>
                {editingExperienceId && (
                  <button type="button" className="btn btn-sm btn-outline-secondary" onClick={resetExperienceForm}>
                    Cancel Edit
                  </button>
                )}
              </div>
            </div>

            {(resume.getExperience || []).length === 0 ? (
              <p className="text-muted mb-0">No experience entries found.</p>
            ) : (
              <div className="d-flex flex-column gap-3">
                {resume.getExperience.map((exp) => (
                  <div key={exp.id} className="border rounded p-3">
                    <h6 className="mb-1">{exp.title} - {exp.company}</h6>
                    <div className="text-muted small mb-2">
                      {formatDate(exp.startDate)} - {exp.isCurrent ? 'Present' : formatDate(exp.endDate)}
                      {exp.isRemote ? ' | Remote' : ''}
                    </div>
                    <p className="mb-0">{exp.description}</p>
                    <div className="d-flex gap-2 mt-2">
                      <button type="button" className="btn btn-sm btn-outline-success" onClick={() => handleEditExperience(exp)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        disabled={deletingExperienceId === exp.id}
                        onClick={() => handleDeleteExperience(exp.id)}
                      >
                        {deletingExperienceId === exp.id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-success" disabled={saving}>
            {saving ? 'Saving...' : 'Save'}
          </button>
          <button type="button" className="btn btn-outline-secondary" onClick={fetchResumeData}>
            Cancel
          </button>
        </div>
      </form>
      <style>{`
        .field-error-inline {
          padding: 0.5rem 0.75rem;
          border-radius: 6px;
          border-left: 4px solid #dc3545;
          background: #fef2f2;
          color: #b91c1c;
          font-size: 0.85rem;
        }
      `}</style>
    </div>
  );
};

export default CandidateResume;
