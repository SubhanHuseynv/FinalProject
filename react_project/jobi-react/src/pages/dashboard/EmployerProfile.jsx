import React, { useState, useEffect } from 'react';
import { getToken } from '../../api/authService';
import { API_BASE } from '../../api/config';

const EmployerProfile = () => {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCountryId, setSelectedCountryId] = useState(null);
  
  const [profileData, setProfileData] = useState({
    name: '',
    profile: '',
    bio: '',
    links: [],
    isBlocked: false,
    about: '',
    companySize: 0,
    address: '',
    mapAddress: '',
    cityId: 0,
    cityName: '',
    countryName: ''
  });

  const [formData, setFormData] = useState({
    about: '',
    companySize: 0,
    address: '',
    mapAddress: '',
    cityId: 0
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
        fetchCountries()
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchProfile = async () => {
    try {
      const token = getToken();
      const res = await fetch(`${API_BASE}/Employer/profile/me`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!res.ok) throw new Error('Failed to fetch profile');
      
      const data = await res.json();
      setProfileData(data);
      setFormData({
        about: data.about || '',
        companySize: data.companySize || 0,
        address: data.address || '',
        mapAddress: data.mapAddress || '',
        cityId: data.cityId || 0
      });

      if (data.cityId) {
        const cityRes = await fetch(`${API_BASE}/Cities/id?id=${data.cityId}`);
        if (cityRes.ok) {
          const cityData = await cityRes.json();
          if (cityData.country?.id) {
            setSelectedCountryId(cityData.country.id);
          }
        }
      }
    } catch (err) {
      setError(err.message);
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

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    
    if (name === 'countryId') {
      setSelectedCountryId(value ? parseInt(value) : null);
      setFormData(prev => ({ ...prev, cityId: 0 }));
      return;
    }
    
    let processedValue = value;
    if (type === 'number' || name === 'cityId' || name === 'companySize') {
      processedValue = value ? parseInt(value) : 0;
    }
    
    setFormData(prev => ({ ...prev, [name]: processedValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(false);

    try {
      const token = getToken();
      const res = await fetch(`${API_BASE}/Employer/profile/me`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!res.ok) {
        const errText = await res.text();
        throw new Error(errText || 'Failed to update profile');
      }

      setSuccess(true);
      await fetchProfile();
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const getCompanySizeLabel = (size) => {
    const sizes = {
      1: '1-10 employees',
      2: '11-50 employees',
      3: '51-200 employees',
      4: '201-500 employees',
      5: '500+ employees'
    };
    return sizes[size] || 'Not specified';
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{minHeight: '400px'}}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1" style={{fontWeight: 600, color: '#1a1a2e'}}>Company Profile</h2>
          <p className="text-muted mb-0">Manage your company information</p>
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
                      alt="Company Logo"
                      style={{
                        width: '120px',
                        height: '120px',
                        borderRadius: '16px',
                        objectFit: 'cover',
                        boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)'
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
                    borderRadius: '16px',
                    background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                    display: profileData.profile ? 'none' : 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#fff',
                    fontSize: '48px',
                    margin: '0 auto',
                    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.3)'
                  }}>
                    <i className="bi bi-building"></i>
                  </div>
                </div>
                <h5 className="mb-1">{profileData.name}</h5>
                <p className="text-muted mb-2">{getCompanySizeLabel(profileData.companySize)}</p>
                {profileData.cityName && (
                  <p className="text-muted mb-3">
                    <i className="bi bi-geo-alt me-1"></i>
                    {profileData.cityName}, {profileData.countryName}
                  </p>
                )}
                <div className="d-flex justify-content-center gap-2">
                  {profileData.links?.map((link, idx) => (
                    <a key={idx} href={link} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-secondary">
                      <i className="bi bi-link-45deg"></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-8 mb-4">
            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0 py-3 px-4">
                <h5 className="mb-0 d-flex align-items-center">
                  <i className="bi bi-building me-2 text-primary"></i>
                  Company Information
                </h5>
              </div>
              <div className="card-body p-4 pt-0">
                <div className="row">
                  <div className="col-md-8 mb-3">
                    <label className="form-label fw-medium">Company Name</label>
                    <input 
                      type="text" 
                      className="form-control bg-light" 
                      value={profileData.name || ''}
                      disabled
                    />
                    <small className="text-muted">Contact admin to change</small>
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-medium">Company Size</label>
                    <select 
                      className="form-select"
                      name="companySize"
                      value={formData.companySize}
                      onChange={handleChange}
                    >
                      <option value="0">Select</option>
                      <option value="1">1-10 employees</option>
                      <option value="2">11-50 employees</option>
                      <option value="3">51-200 employees</option>
                      <option value="4">201-500 employees</option>
                      <option value="5">500+ employees</option>
                    </select>
                  </div>
                  <div className="col-12 mb-0">
                    <label className="form-label fw-medium">About Company</label>
                    <textarea 
                      className="form-control" 
                      rows="4"
                      name="about"
                      value={formData.about}
                      onChange={handleChange}
                      placeholder="Write about your company, culture, mission..."
                      style={{resize: 'none'}}
                    ></textarea>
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
                  <i className="bi bi-geo-alt me-2 text-primary"></i>
                  Location
                </h5>
              </div>
              <div className="card-body p-4 pt-0">
                <div className="row">
                  <div className="col-md-6 mb-3">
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
                    <label className="form-label fw-medium">City <span className="text-danger">*</span></label>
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
                  <div className="col-12 mb-0">
                    <label className="form-label fw-medium">Office Address</label>
                    <input 
                      type="text" 
                      className="form-control"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Enter office address"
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
                  <i className="bi bi-map me-2 text-primary"></i>
                  Map Location
                </h5>
              </div>
              <div className="card-body p-4 pt-0">
                <div className="mb-0">
                  <label className="form-label fw-medium">Google Maps Link</label>
                  <input 
                    type="text" 
                    className="form-control"
                    name="mapAddress"
                    value={formData.mapAddress}
                    onChange={handleChange}
                    placeholder="https://maps.google.com/..."
                  />
                  <small className="text-muted">Paste your Google Maps embed or share link</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-header bg-white border-0 py-3 px-4">
            <h5 className="mb-0 d-flex align-items-center">
              <i className="bi bi-info-circle me-2 text-primary"></i>
              Bio
            </h5>
          </div>
          <div className="card-body p-4 pt-0">
            <p className="mb-0" style={{whiteSpace: 'pre-wrap'}}>
              {profileData.bio || 'No bio added yet.'}
            </p>
            <small className="text-muted">Bio is managed through account settings</small>
          </div>
        </div>

        <div className="d-flex justify-content-end gap-3 pt-2">
          <button type="button" className="btn btn-light px-4" onClick={fetchProfile}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary px-4" disabled={saving}>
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
          border-color: #6366f1;
          box-shadow: 0 0 0 0.2rem rgba(99, 102, 241, 0.15);
        }
        .card {
          transition: box-shadow 0.2s ease;
        }
        .card:hover {
          box-shadow: 0 0.5rem 1.5rem rgba(0,0,0,0.08) !important;
        }
        .btn-primary {
          background: linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);
          border: none;
        }
        .btn-primary:hover {
          background: linear-gradient(135deg, #4f46e5 0%, #4338ca 100%);
        }
      `}</style>
    </div>
  );
};

export default EmployerProfile;
