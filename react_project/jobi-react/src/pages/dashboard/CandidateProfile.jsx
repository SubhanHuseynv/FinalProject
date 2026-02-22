import React, { useState, useEffect } from 'react';
import { getProfileIdsFromToken } from '../../api/authService';
import { API_BASE } from '../../api/config';
import { authFetch } from '../../api/api';
import { extractApiErrorMessage } from '../../api/errorUtils';

const CandidateProfile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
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
        age: data.age ?? null,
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
    
    if (name === 'countryId') {
      setSelectedCountryId(value ? parseInt(value) : null);
      setFormData(prev => ({ ...prev, cityId: null }));
      return;
    }
    
    let processedValue = value;
    if (type === 'checkbox') {
      processedValue = checked;
    } else if (type === 'number' || name === 'gender' || name === 'cityId') {
      processedValue = value ? parseInt(value) : null;
    }
    
    setFormData(prev => ({ ...prev, [name]: processedValue }));
  };

  const handleSkillToggle = (skillId) => {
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
        setError(extractApiErrorMessage(errText, 'Failed to upload photo.', res.status));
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const { candidateId } = getProfileIdsFromToken();
      if (!candidateId) {
        setError('Candidate profile claim not found. Please log in again.');
        return;
      }

      const updateData = {
        headline: formData.headline,
        surname: formData.surname,
        isShown: formData.isShown,
        minExpectedSalary: formData.minExpectedSalary,
        maxExpectedSalary: formData.maxExpectedSalary,
        age: formData.age,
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
        } else {
          setError(extractApiErrorMessage(errText, `Update failed (Status: ${res.status})`, res.status));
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

      {error && (
        <div className="alert alert-danger alert-dismissible fade show" role="alert">
          {error}
          <button type="button" className="btn-close" onClick={() => setError(null)}></button>
        </div>
      )}

      {success && (
        <div className="alert alert-success alert-dismissible fade show" role="alert">
          Profile updated successfully!
          <button type="button" className="btn-close" onClick={() => setSuccess(false)}></button>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body p-4 text-center">
                <div className="position-relative d-inline-block mb-3">
                  {profileData.profile ? (
                    <img 
                      src={`${API_BASE}/assets/images/profile/${profileData.profile}`}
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
                    display: profileData.profile ? 'none' : 'flex',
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
                <button
                  type="button"
                  onClick={handlePhotoClick}
                  disabled={uploadingPhoto}
                  className="btn btn-outline-success btn-sm mb-3"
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
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Surname</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="surname"
                      value={formData.surname}
                      onChange={handleChange}
                      placeholder="Enter your surname"
                    />
                  </div>
                  <div className="col-md-12 mb-3">
                    <label className="form-label fw-medium">Headline <span className="text-danger">*</span></label>
                    <input 
                      type="text" 
                      className="form-control" 
                      name="headline"
                      value={formData.headline}
                      onChange={handleChange}
                      placeholder="e.g. Senior Software Developer"
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Age</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      name="age"
                      value={formData.age || ''}
                      onChange={handleChange}
                      placeholder="Your age"
                      min="16"
                      max="100"
                    />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Gender</label>
                    <select 
                      className="form-select"
                      name="gender"
                      value={formData.gender ?? ''}
                      onChange={handleChange}
                    >
                      <option value="">Select</option>
                      <option value="1">Male</option>
                      <option value="2">Female</option>
                    </select>
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Country</label>
                    <select 
                      className="form-select"
                      name="countryId"
                      value={selectedCountryId || ''}
                      onChange={handleChange}
                    >
                      <option value="">Select Country</option>
                      {countries.map(country => (
                        <option key={country.id} value={country.id}>{country.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">City</label>
                    <select 
                      className="form-select"
                      name="cityId"
                      value={formData.cityId || ''}
                      onChange={handleChange}
                      disabled={!selectedCountryId}
                    >
                      <option value="">Select City</option>
                      {cities.map(city => (
                        <option key={city.id} value={city.id}>{city.name}</option>
                      ))}
                    </select>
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
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Minimum ($/year)</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      name="minExpectedSalary"
                      value={formData.minExpectedSalary || ''}
                      onChange={handleChange}
                      placeholder="Min salary"
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-medium">Maximum ($/year)</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      name="maxExpectedSalary"
                      value={formData.maxExpectedSalary || ''}
                      onChange={handleChange}
                      placeholder="Max salary"
                    />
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
                <textarea 
                  className="form-control" 
                  rows="4"
                  name="overview"
                  value={formData.overview}
                  onChange={handleChange}
                  placeholder="Write about yourself, your experience and goals..."
                  style={{resize: 'none'}}
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0 py-3 px-4">
            <h5 className="mb-0 d-flex align-items-center">
              <i className="bi bi-tools me-2 text-success"></i>
              Skills
            </h5>
          </div>
          <div className="card-body p-4 pt-0">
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
        .form-control:focus, .form-select:focus {
          border-color: #00bf58;
          box-shadow: 0 0 0 0.2rem rgba(0, 191, 88, 0.15);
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
      `}</style>
    </div>
  );
};

export default CandidateProfile;
