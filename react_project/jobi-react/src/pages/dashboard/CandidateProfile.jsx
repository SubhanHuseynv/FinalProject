import React, { useState, useEffect } from 'react';
import { getProfileIdsFromToken } from '../../api/authService';
import { API_BASE } from '../../api/config';
import { authFetch } from '../../api/api';
import { getProfileImageUrl } from '../../utils/mediaUrls';
import { extractApiErrorMessage, parseApiValidationErrors } from '../../api/errorUtils';

const mapProfileError = (msg) => {
  const m = (msg || '').toLowerCase();
  if (m.includes('user not found') || m.includes('profile not found')) return 'Profile not found. Please log in again.';
  if (m.includes('blocked')) return 'Your account has been blocked. Contact support.';
  if (m.includes('city not found') || m.includes('cityid')) return 'Please select a valid city.';
  if (m.includes('headline') || m.includes('minimum length')) return 'Headline must be at least 3 characters.';
  if (m.includes('age') && m.includes('greater')) return 'Age must be greater than 0.';
  if (m.includes('gender')) return 'Please select a valid gender.';
  if (m.includes('skill')) return 'Please select at least one skill.';
  if (m.includes('overview') || m.includes('visible')) return 'Overview is required when profile is visible.';
  if (m.includes('salary')) return 'Please check salary values. Max must be >= min.';
  return msg;
};

const CandidateProfile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [deletingPhoto, setDeletingPhoto] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const clearFieldError = (field) => {
    setFieldErrors((prev) => {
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

  const setFieldError = (field, message) => {
    setFieldErrors((prev) => ({ ...prev, [field]: message }));
    setError(null);
    setTimeout(() => scrollToError(`#field-${field}`), 50);
  };
  
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [allSkills, setAllSkills] = useState([]);
  const [selectedCountryId, setSelectedCountryId] = useState(null);
  const fileInputRef = React.useRef(null);
  
  const [profileData, setProfileData] = useState({
    name: '',
    surname: '',
    profile: '',
    bio: '',
    links: [],
    headline: '',
    isShown: false,
    minExpectedSalary: 0,
    maxExpectedSalary: 0,
    age: 0,
    gender: '',
    cityId: null,
    cityName: '',
    countryName: '',
    skills: []
  });

  const [formData, setFormData] = useState({
    headline: '',
    surname: '',
    isShown: false,
    minExpectedSalary: null,
    maxExpectedSalary: null,
    age: null,
    gender: null,
    cityId: null,
    overview: '',
    skillIds: []
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedCountryId) {
      fetchCities(selectedCountryId);
    }
  }, [selectedCountryId]);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      await Promise.all([
        fetchProfile(),
        fetchCountries(),
        fetchSkills()
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const { candidateId } = getProfileIdsFromToken();
      if (!candidateId) {
        setError('Candidate profile claim not found. Please log in again.');
        return;
      }
      
      const res = await authFetch(`/Candidate/profile/${candidateId}`);
      
      if (!res.ok) {
        const errorText = await res.text();
        if (res.status === 401) {
          setError('Session expired. Please log in again.');
        } else if (res.status === 403) {
          setError('You do not have access to this page.');
        } else {
          setError(extractApiErrorMessage(errorText, `Failed to load profile (Status: ${res.status})`, res.status));
        }
        return;
      }
      
      const data = await res.json();
      setProfileData(data);
      
      const genderValue = data.gender === 'Male' ? 1 : data.gender === 'Female' ? 2 : null;
      
      setFormData({
        headline: data.headline || '',
        surname: data.surname || '',
        isShown: data.isShown || false,
        minExpectedSalary: data.minExpectedSalary ?? null,
        maxExpectedSalary: data.maxExpectedSalary ?? null,
        age: (data.age === 0 || data.age === null || data.age === undefined) ? null : data.age,
        gender: genderValue,
        cityId: data.cityId ?? null,
        overview: data.bio || '',
        skillIds: data.skills?.map(s => s.id) || []
      });

      if (data.cityId) {
        try {
          const cityRes = await fetch(`${API_BASE}/Cities/id?id=${data.cityId}`);
          if (cityRes.ok) {
            const cityData = await cityRes.json();
            if (cityData.country?.id) {
              setSelectedCountryId(cityData.country.id);
            }
          }
        } catch (cityErr) {
          console.error('City fetch error:', cityErr);
        }
      }
    } catch (err) {
      setError(err?.message === 'Session expired'
        ? 'Session expired. Please log in again.'
        : `Network error: ${err.message}`);
    }
  };

  const fetchCountries = async () => {
    try {
      const res = await fetch(`${API_BASE}/Countries`);
      if (res.ok) {
        const data = await res.json();
        setCountries(data);
      }
    } catch (err) {
      console.error('Failed to fetch countries:', err);
    }
  };

  const fetchCities = async (countryId) => {
    try {
      const res = await fetch(`${API_BASE}/Cities?countryId=${countryId}`);
      if (res.ok) {
        const data = await res.json();
        setCities(data);
      }
    } catch (err) {
      console.error('Failed to fetch cities:', err);
    }
  };

  const fetchSkills = async () => {
    try {
      const res = await fetch(`${API_BASE}/Skills`);
      if (res.ok) {
        const data = await res.json();
        setAllSkills(data);
      }
    } catch (err) {
      console.error('Failed to fetch skills:', err);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    clearFieldError(name);

    if (name === 'countryId') {
      clearFieldError('cityId');
      setSelectedCountryId(value ? parseInt(value) : null);
      setFormData(prev => ({ ...prev, cityId: null }));
      return;
    }
    
    let processedValue = value;
    if (type === 'checkbox') {
      processedValue = checked;
    } else if (name === 'age') {
      const num = value ? parseInt(value) : null;
      processedValue = (num === 0 || num === null) ? null : num;
    } else if (type === 'number' || name === 'gender' || name === 'cityId' || name === 'minExpectedSalary' || name === 'maxExpectedSalary') {
      processedValue = value ? parseInt(value) : null;
    }
    
    setFormData(prev => ({ ...prev, [name]: processedValue }));
  };

  const handleSkillToggle = (skillId) => {
    clearFieldError('skillIds');
    setFormData(prev => {
      const currentSkills = prev.skillIds || [];
      if (currentSkills.includes(skillId)) {
        return { ...prev, skillIds: currentSkills.filter(id => id !== skillId) };
      } else {
        return { ...prev, skillIds: [...currentSkills, skillId] };
      }
    });
  };

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Only image files can be uploaded.');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setError('Image size cannot exceed 3MB.');
      return;
    }

    setUploadingPhoto(true);
    setError(null);

    try {
      const { candidateId } = getProfileIdsFromToken();
      if (!candidateId) {
        setError('Candidate profile claim not found. Please log in again.');
        return;
      }

      const formDataUpload = new FormData();
      formDataUpload.append('image', file);

      const res = await authFetch(`/Candidate/profile/${candidateId}/uploadImage`, {
        method: 'PUT',
        body: formDataUpload
      });

      if (!res.ok) {
        const errText = await res.text();
        setError(mapProfileError(extractApiErrorMessage(errText, 'Failed to upload photo.', res.status)));
        setTimeout(() => scrollToError('#candidate-profile-error'), 50);
        return;
      }

      setSuccess(true);
      await fetchProfile();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err?.message === 'Session expired'
        ? 'Session expired. Please log in again.'
        : `Network error: ${err.message}`);
    } finally {
      setUploadingPhoto(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDeletePhoto = async () => {
    const imageName = profileData.imageName ?? profileData.profile;
    if (!imageName || imageName === 'avatar2.png') return;
    if (!window.confirm('Remove profile photo? Default avatar will be used.')) return;

    setDeletingPhoto(true);
    setError(null);
    try {
      const { candidateId } = getProfileIdsFromToken();
      if (!candidateId) {
        setError('Candidate profile claim not found.');
        return;
      }

      const res = await authFetch(`/Candidate/profile/${candidateId}/deleteImage?ImageName=${encodeURIComponent(imageName)}`, { method: 'DELETE' });
      if (!res.ok) {
        const errText = await res.text();
        setError(mapProfileError(extractApiErrorMessage(errText, 'Failed to remove photo.', res.status)));
        setTimeout(() => scrollToError('#candidate-profile-error'), 50);
        return;
      }
      setSuccess(true);
      await fetchProfile();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err?.message === 'Session expired' ? 'Session expired. Please log in again.' : `Network error: ${err.message}`);
      setTimeout(() => scrollToError('#candidate-profile-error'), 50);
    } finally {
      setDeletingPhoto(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setFieldErrors({});
    setSuccess(false);

    try {
      const { candidateId } = getProfileIdsFromToken();
      if (!candidateId) {
        setError('Candidate profile claim not found. Please log in again.');
        setTimeout(() => scrollToError('#candidate-profile-error'), 50);
        return;
      }

      const validateInOrder = () => {
        if (formData.isShown && (!formData.surname?.trim())) {
          setFieldError('surname', 'Profile is visible, please fill surname.');
          return false;
        }

        if (formData.isShown) {
          if (!formData.headline?.trim()) {
            setFieldError('headline', 'Profile is visible, please fill headline.');
            return false;
          }
          if (formData.headline.trim().length < 3) {
            setFieldError('headline', 'Headline must be at least 3 characters.');
            return false;
          }
        } else if (formData.headline?.trim() && formData.headline.trim().length < 3) {
          setFieldError('headline', 'Headline must be at least 3 characters.');
          return false;
        }

        if (formData.isShown) {
          if (formData.age === null || formData.age === '' || formData.age === 0) {
            setFieldError('age', 'Profile is visible, please enter your age.');
            return false;
          }
          if (formData.age < 16 || formData.age > 100) {
            setFieldError('age', 'Age must be between 16 and 100.');
            return false;
          }
        } else if (formData.age !== null && formData.age !== '' && formData.age !== 0 && (formData.age < 16 || formData.age > 100)) {
          setFieldError('age', 'Age must be between 16 and 100.');
          return false;
        }

        if (formData.isShown && (!formData.gender || formData.gender === 0)) {
          setFieldError('gender', 'Profile is visible, please select gender.');
          return false;
        }

        if (formData.isShown && !selectedCountryId) {
          setFieldError('countryId', 'Profile is visible, please select a country.');
          return false;
        }

        if (formData.isShown && (!formData.cityId || formData.cityId === 0)) {
          setFieldError('cityId', 'Profile is visible, please select a city.');
          return false;
        }

        if (formData.isShown) {
          if (formData.minExpectedSalary === null || formData.minExpectedSalary === '' || formData.minExpectedSalary === undefined) {
            setFieldError('minExpectedSalary', 'Profile is visible, please enter minimum salary.');
            return false;
          }
          if (Number(formData.minExpectedSalary) < 0) {
            setFieldError('minExpectedSalary', 'Minimum salary must be 0 or greater.');
            return false;
          }
        }

        if (formData.isShown) {
          if (formData.maxExpectedSalary === null || formData.maxExpectedSalary === '' || formData.maxExpectedSalary === undefined) {
            setFieldError('maxExpectedSalary', 'Profile is visible, please enter maximum salary.');
            return false;
          }
          if (Number(formData.maxExpectedSalary) < 0) {
            setFieldError('maxExpectedSalary', 'Maximum salary must be 0 or greater.');
            return false;
          }
          if (Number(formData.maxExpectedSalary) < Number(formData.minExpectedSalary)) {
            setFieldError('maxExpectedSalary', 'Maximum salary must be greater than or equal to minimum.');
            return false;
          }
        }

        if (formData.isShown && (!formData.overview?.trim())) {
          setFieldError('overview', 'Profile is visible, please fill overview.');
          return false;
        }

        if (formData.isShown && (!formData.skillIds?.length || formData.skillIds.length === 0)) {
          setFieldError('skillIds', 'Profile is visible, please select at least one skill.');
          return false;
        }

        return true;
      };

      if (!validateInOrder()) return;

      const updateData = {
        headline: formData.headline,
        surname: formData.surname,
        isShown: formData.isShown,
        minExpectedSalary: formData.minExpectedSalary,
        maxExpectedSalary: formData.maxExpectedSalary,
        age: (formData.age === '' || formData.age === null || formData.age === 0) ? null : formData.age,
        gender: formData.gender,
        cityId: formData.cityId,
        overview: formData.overview,
        skillIds: formData.skillIds
      };

      const res = await authFetch(`/Candidate/profile/${candidateId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
      });

      if (!res.ok) {
        const errText = await res.text();
        if (res.status === 401) {
          setError('Session expired. Please log in again.');
        } else if (res.status === 403) {
          setError('You do not have permission for this action.');
        } else if (res.status === 400) {
          const { fieldErrors: apiFieldErrors, globalMessage } = parseApiValidationErrors(errText);
          if (Object.keys(apiFieldErrors).length > 0) {
            const fieldOrder = ['surname', 'headline', 'age', 'gender', 'countryId', 'cityId', 'minExpectedSalary', 'maxExpectedSalary', 'overview', 'skillIds'];
            const firstField = fieldOrder.find((f) => apiFieldErrors[f]);
            const singleError = firstField ? { [firstField]: apiFieldErrors[firstField] } : apiFieldErrors;
            setFieldErrors(singleError);
            setError(globalMessage || extractApiErrorMessage(errText, 'Validation failed.', res.status));
            setTimeout(() => scrollToError(firstField ? `#field-${firstField}` : '#candidate-profile-error'), 50);
          } else {
            setError(mapProfileError(extractApiErrorMessage(errText, 'Update failed.', res.status)));
            setTimeout(() => scrollToError('#candidate-profile-error'), 50);
          }
        } else {
          setError(mapProfileError(extractApiErrorMessage(errText, `Update failed (Status: ${res.status})`, res.status)));
          setTimeout(() => scrollToError('#candidate-profile-error'), 50);
        }
        return;
      }

      setSuccess(true);
      await fetchProfile();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err?.message === 'Session expired'
        ? 'Session expired. Please log in again.'
        : `Network error: ${err.message}`);
      setTimeout(() => scrollToError('#candidate-profile-error'), 50);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{minHeight: '400px'}}>
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1" style={{fontWeight: 600, color: '#1a1a2e'}}>My Profile</h2>
          <p className="text-muted mb-0">Manage your personal information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4 text-center">
                <div className="position-relative d-inline-block mb-3">
                  {(profileData.secureUrl ?? profileData.profile) ? (
                    <img 
                      src={getProfileImageUrl(profileData.secureUrl ?? profileData.profile)}
                      alt="Profile"
                      style={{
                        width: '120px',
                        height: '120px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        boxShadow: '0 8px 24px rgba(0, 191, 88, 0.3)'
                      }}
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div style={{
                    width: '120px',
                    height: '120px',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #00bf58 0%, #00a34d 100%)',
                    display: (profileData.secureUrl ?? profileData.profile) ? 'none' : 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '48px',
                    margin: '0 auto',
                    boxShadow: '0 8px 24px rgba(0, 191, 88, 0.3)'
                  }}>
                    <i className="bi bi-person-fill"></i>
                  </div>
                  <button
                    type="button"
                    onClick={handlePhotoClick}
                    disabled={uploadingPhoto}
                    style={{
                      position: 'absolute',
                      bottom: '0',
                      right: '0',
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: '#00bf58',
                      border: '3px solid #fff',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                    }}
                  >
                    {uploadingPhoto ? (
                      <span className="spinner-border spinner-border-sm"></span>
                    ) : (
                      <i className="bi bi-camera-fill" style={{fontSize: '14px'}}></i>
                    )}
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handlePhotoChange}
                    accept="image/*"
                    style={{ display: 'none' }}
                  />
                </div>
                <h5 className="mb-1">{profileData.name} {profileData.surname}</h5>
                <p className="text-muted mb-2">{profileData.headline || 'Candidate'}</p>
                {profileData.cityName && (
                  <p className="text-muted mb-3">
                    <i className="bi bi-geo-alt me-1"></i>
                    {profileData.cityName}, {profileData.countryName}
                  </p>
                )}
                <div className="d-flex justify-content-center gap-2 mb-3">
                  <button
                    type="button"
                    onClick={handlePhotoClick}
                    disabled={uploadingPhoto}
                    className="btn btn-outline-success btn-sm"
                  >
                    {uploadingPhoto ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-1"></span>
                        Uploading...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-upload me-1"></i>
                        Change Photo
                      </>
                    )}
                  </button>
                  {(profileData.secureUrl ?? profileData.profile) && (profileData.imageName ?? profileData.profile) !== 'avatar2.png' && (
                    <button
                      type="button"
                      onClick={handleDeletePhoto}
                      disabled={deletingPhoto}
                      className="btn btn-outline-danger btn-sm"
                    >
                      {deletingPhoto ? (
                        <span className="spinner-border spinner-border-sm"></span>
                      ) : (
                        <>
                          <i className="bi bi-trash me-1"></i>
                          Remove Photo
                        </>
                      )}
                    </button>
                  )}
                </div>
                <div className="form-check form-switch d-flex justify-content-center align-items-center gap-2">
                  <input 
                    className="form-check-input" 
                    type="checkbox" 
                    id="isShown"
                    name="isShown"
                    checked={formData.isShown}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="isShown">
                    Visible to Employers
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-8 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 py-3 px-4">
                <h5 className="mb-0 d-flex align-items-center">
                  <i className="bi bi-person-badge me-2 text-success"></i>
                  Basic Information
                </h5>
              </div>
              <div className="card-body p-4 pt-0">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Name</label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      value={profileData.name || ''}
                      disabled
                    />
                    <small className="text-muted">Contact admin to change</small>
                  </div>
                  <div id="field-surname" className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Surname</label>
                    <input 
                      type="text" 
                      className={`form-control ${fieldErrors.surname ? 'is-invalid' : ''}`}
                      name="surname"
                      value={formData.surname}
                      onChange={handleChange}
                      placeholder="Enter your surname"
                    />
                    {fieldErrors.surname && (
                      <div className="field-error-inline mt-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                        <span className="flex-grow-1">{fieldErrors.surname}</span>
                        <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('surname')} aria-label="Close"></button>
                      </div>
                    )}
                  </div>
                  <div id="field-headline" className="col-md-12 mb-3">
                    <label className="form-label fw-medium">Headline <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className={`form-control ${fieldErrors.headline ? 'is-invalid' : ''}`}
                      name="headline"
                      value={formData.headline}
                      onChange={handleChange}
                      placeholder="e.g. Senior Software Developer"
                    />
                    {fieldErrors.headline && (
                      <div className="field-error-inline mt-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                        <span className="flex-grow-1">{fieldErrors.headline}</span>
                        <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('headline')} aria-label="Close"></button>
                      </div>
                    )}
                  </div>
                  <div id="field-age" className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Age</label>
                    <input 
                      type="number" 
                      className={`form-control ${fieldErrors.age ? 'is-invalid' : ''}`}
                      name="age"
                      value={formData.age || ''}
                      onChange={handleChange}
                      placeholder="Your age"
                      min="16"
                      max="100"
                    />
                    {fieldErrors.age && (
                      <div className="field-error-inline mt-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                        <span className="flex-grow-1">{fieldErrors.age}</span>
                        <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('age')} aria-label="Close"></button>
                      </div>
                    )}
                  </div>
                  <div id="field-gender" className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Gender</label>
                    <select 
                      className={`form-control ${fieldErrors.gender ? 'is-invalid' : ''}`}
                      name="gender"
                      value={formData.gender ?? ''}
                      onChange={handleChange}
                    >
                      <option value="" disabled>Select gender</option>
                      <option value="1">Male</option>
                      <option value="2">Female</option>
                    </select>
                    {fieldErrors.gender && (
                      <div className="field-error-inline mt-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                        <span className="flex-grow-1">{fieldErrors.gender}</span>
                        <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('gender')} aria-label="Close"></button>
                      </div>
                    )}
                  </div>
                  <div id="field-countryId" className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Country</label>
                    <select 
                      className={`form-control ${fieldErrors.countryId ? 'is-invalid' : ''}`}
                      name="countryId"
                      value={selectedCountryId ?? ''}
                      onChange={handleChange}
                    >
                      <option value="" disabled>Select country</option>
                      {countries.map(country => (
                        <option key={country.id} value={country.id}>{country.name}</option>
                      ))}
                    </select>
                    {fieldErrors.countryId && (
                      <div className="field-error-inline mt-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                        <span className="flex-grow-1">{fieldErrors.countryId}</span>
                        <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('countryId')} aria-label="Close"></button>
                      </div>
                    )}
                  </div>
                  <div id="field-cityId" className="col-md-6 mb-3">
                    <label className="form-label fw-medium">City</label>
                    <select 
                      className={`form-control ${fieldErrors.cityId ? 'is-invalid' : ''}`}
                      name="cityId"
                      value={formData.cityId ?? ''}
                      onChange={handleChange}
                      disabled={!selectedCountryId}
                    >
                      <option value="" disabled>{selectedCountryId ? 'Select city' : 'Select country first'}</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.id}>{city.name}</option>
                      ))}
                    </select>
                    {fieldErrors.cityId && (
                      <div className="field-error-inline mt-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                        <span className="flex-grow-1">{fieldErrors.cityId}</span>
                        <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('cityId')} aria-label="Close"></button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-header bg-white border-0 py-3 px-4">
                <h5 className="mb-0 d-flex align-items-center">
                  <i className="bi bi-cash me-2 text-success"></i>
                  Salary Expectation
                </h5>
              </div>
              <div className="card-body p-4 pt-0">
                <div className="row">
                  <div id="field-minExpectedSalary" className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Minimum ($/year)</label>
                    <input 
                      type="number" 
                      className={`form-control ${fieldErrors.minExpectedSalary ? 'is-invalid' : ''}`}
                      name="minExpectedSalary"
                      value={formData.minExpectedSalary ?? ''}
                      onChange={handleChange}
                      placeholder="Min salary"
                    />
                    {fieldErrors.minExpectedSalary && (
                      <div className="field-error-inline mt-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                        <span className="flex-grow-1">{fieldErrors.minExpectedSalary}</span>
                        <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('minExpectedSalary')} aria-label="Close"></button>
                      </div>
                    )}
                  </div>
                  <div id="field-maxExpectedSalary" className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Maximum ($/year)</label>
                    <input 
                      type="number" 
                      className={`form-control ${fieldErrors.maxExpectedSalary ? 'is-invalid' : ''}`}
                      name="maxExpectedSalary"
                      value={formData.maxExpectedSalary ?? ''}
                      onChange={handleChange}
                      placeholder="Max salary"
                    />
                    {fieldErrors.maxExpectedSalary && (
                      <div className="field-error-inline mt-2" role="alert">
                        <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                        <span className="flex-grow-1">{fieldErrors.maxExpectedSalary}</span>
                        <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('maxExpectedSalary')} aria-label="Close"></button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-header bg-white border-0 py-3 px-4">
                <h5 className="mb-0 d-flex align-items-center">
                  <i className="bi bi-file-text me-2 text-success"></i>
                  Overview / Bio
                </h5>
              </div>
              <div className="card-body p-4 pt-0">
                <div id="field-overview">
                  <textarea 
                    className={`form-control ${fieldErrors.overview ? 'is-invalid' : ''}`}
                    rows="4"
                    name="overview"
                    value={formData.overview}
                    onChange={handleChange}
                    placeholder="Write about yourself, your experience and goals..."
                    style={{resize: 'none'}}
                  ></textarea>
                  {fieldErrors.overview && (
                    <div className="field-error-inline mt-2" role="alert">
                      <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                      <span className="flex-grow-1">{fieldErrors.overview}</span>
                      <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('overview')} aria-label="Close"></button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="field-skillIds" className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0 py-3 px-4">
            <h5 className="mb-0 d-flex align-items-center">
              <i className="bi bi-tools me-2 text-success"></i>
              Skills
            </h5>
          </div>
          <div className="card-body p-4 pt-0">
            {fieldErrors.skillIds && (
              <div className="field-error-inline mb-3" role="alert">
                <i className="bi bi-exclamation-circle me-2 flex-shrink-0"></i>
                <span className="flex-grow-1">{fieldErrors.skillIds}</span>
                <button type="button" className="btn-close btn-close-sm ms-2 flex-shrink-0" onClick={() => clearFieldError('skillIds')} aria-label="Close"></button>
              </div>
            )}
            <p className="text-muted mb-3">Select your skills:</p>
            <div className="d-flex flex-wrap gap-2">
              {allSkills.map((skill) => {
                const isSelected = formData.skillIds?.includes(skill.id);
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={`btn btn-sm ${isSelected ? 'btn-success' : 'btn-outline-secondary'}`}
                    onClick={() => handleSkillToggle(skill.id)}
                  >
                    {isSelected && <i className="bi bi-check me-1"></i>}
                    {skill.name}
                  </button>
                );
              })}
            </div>
            {formData.skillIds?.length > 0 && (
              <div className="mt-3">
                <small className="text-muted">Selected: {formData.skillIds.length} skill(s)</small>
              </div>
            )}
          </div>
        </div>

        {((error && Object.keys(fieldErrors).length === 0) || success) && (
          <div className="mb-4">
            {error && Object.keys(fieldErrors).length === 0 && (
              <div id="candidate-profile-error" className="field-error-box d-flex align-items-center" role="alert">
                <i className="bi bi-exclamation-circle me-2"></i>
                <span>{error}</span>
                <button type="button" className="btn-close btn-close-sm ms-auto" onClick={() => { setError(null); setFieldErrors({}); }} aria-label="Close"></button>
              </div>
            )}
            {success && (
              <div className="field-success-box d-flex align-items-center" role="alert">
                <i className="bi bi-check-circle me-2"></i>
                <span>Profile updated successfully!</span>
                <button type="button" className="btn-close btn-close-sm ms-auto" onClick={() => setSuccess(false)} aria-label="Close"></button>
              </div>
            )}
          </div>
        )}

        <div className="d-flex justify-content-end gap-3 pt-2">
          <button type="button" className="btn btn-light px-4" onClick={fetchProfile}>
            Cancel
          </button>
          <button type="submit" className="btn btn-success px-4" disabled={saving}>
            {saving ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Saving...
              </>
            ) : (
              <>
                <i className="bi bi-check2 me-2"></i>Save Changes
              </>
            )}
          </button>
        </div>
      </form>

      <style>{`
        .form-control:focus, .form-select:focus, select.form-control:focus {
          border-color: #00bf58;
          box-shadow: 0 0 0 0.2rem rgba(0, 191, 88, 0.15);
        }
        select.form-control {
          padding: 0.375rem 0.75rem;
          height: calc(1.5em + 0.75rem + 2px);
          cursor: pointer;
        }
        .card {
          transition: box-shadow 0.2s ease;
        }
        .card:hover {
          box-shadow: 0 0.5rem 1.5rem rgba(0,0,0,0.08) !important;
        }
        .form-switch .form-check-input:checked {
          background-color: #00bf58;
          border-color: #00bf58;
        }
        .field-error-box {
          padding: 0.75rem 1rem;
          border-radius: 8px;
          border-left: 4px solid #dc3545;
          background: #fef2f2;
          color: #b91c1c;
          font-size: 0.9rem;
        }
        .field-success-box {
          padding: 0.75rem 1rem;
          border-radius: 8px;
          border-left: 4px solid #16a34a;
          background: #f0fdf4;
          color: #15803d;
          font-size: 0.9rem;
        }
        .field-error-inline {
          padding: 0.5rem 0.75rem;
          margin-top: 0.5rem;
          border-radius: 6px;
          border-left: 4px solid #dc3545;
          background: #fef2f2;
          color: #b91c1c;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
        }
      `}</style>
    </div>
  );
};

export default CandidateProfile;
