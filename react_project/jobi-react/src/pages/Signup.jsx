import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { registerCandidate, registerEmployer } from '../api/authService';
import { API_BASE } from '../api/config';

const Signup = () => {
  const [regCandidate, setRegCandidate] = useState({ name: '', surname: '', username: '', email: '', password: '', confirmPassword: '', headline: '', bio: '', profile: null });
  const [regEmployer, setRegEmployer] = useState({ name: '', username: '', email: '', password: '', confirmPassword: '', bio: '', countryId: '', cityId: '', employeeSize: '', profile: null });
  const [countries, setCountries] = useState([]);
  const [cities, setCities] = useState([]);
  const [regError, setRegError] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [showCandidatePassword, setShowCandidatePassword] = useState(false);
  const [showCandidateConfirmPassword, setShowCandidateConfirmPassword] = useState(false);
  const [showEmployerPassword, setShowEmployerPassword] = useState(false);
  const [showEmployerConfirmPassword, setShowEmployerConfirmPassword] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/Countries`)
      .then(res => res.ok ? res.json() : [])
      .then(d => setCountries(Array.isArray(d) ? d : []))
      .catch(() => setCountries([]));
  }, []);

  useEffect(() => {
    const countryId = Number(regEmployer.countryId) || 0;
    if (countryId <= 0) {
      setCities([]);
      return;
    }
    fetch(`${API_BASE}/Cities?countryId=${countryId}`)
      .then(res => res.ok ? res.json() : [])
      .then(d => setCities(Array.isArray(d) ? d : []))
      .catch(() => setCities([]));
  }, [regEmployer.countryId]);

  const openLoginModal = () => {
    const el = document.getElementById('loginModal');
    if (el && window.bootstrap?.Modal) window.bootstrap.Modal.getOrCreateInstance(el).show();
  };

  const handleRegCandidate = async (e) => {
    e.preventDefault();
    setRegError('');
    setSuccessMsg('');
    if (regCandidate.password !== regCandidate.confirmPassword) {
      setRegError('Password and Confirm Password must match');
      return;
    }
    setRegLoading(true);
    try {
      await registerCandidate(regCandidate);
      setSuccessMsg('Registration successful. We sent a verification email. Please confirm your email before signing in.');
      setRegCandidate({ name: '', surname: '', username: '', email: '', password: '', confirmPassword: '', headline: '', bio: '', profile: null });
    } catch (err) {
      setRegError(err.message || 'Registration failed');
    } finally {
      setRegLoading(false);
    }
  };

  const handleRegEmployer = async (e) => {
    e.preventDefault();
    setRegError('');
    setSuccessMsg('');
    if (regEmployer.password !== regEmployer.confirmPassword) {
      setRegError('Password and Confirm Password must match');
      return;
    }
    const countryId = Number(regEmployer.countryId) || 0;
    const cityId = Number(regEmployer.cityId) || 0;
    const employeeSize = Number(regEmployer.employeeSize) || 0;
    if (countryId <= 0) {
      setRegError('Please select a country');
      return;
    }
    if (cityId <= 0) {
      setRegError('Please select a city');
      return;
    }
    if (employeeSize <= 0) {
      setRegError('Please select employer size');
      return;
    }
    setRegLoading(true);
    try {
      await registerEmployer({ ...regEmployer, cityId, employeeSize });
      setSuccessMsg('Registration successful. We sent a verification email. Please confirm your email before signing in.');
      setRegEmployer({ name: '', username: '', email: '', password: '', confirmPassword: '', bio: '', countryId: '', cityId: '', employeeSize: '', profile: null });
      setCities([]);
    } catch (err) {
      setRegError(err.message || 'Registration failed');
    } finally {
      setRegLoading(false);
    }
  };

  return (
    <>
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">Register</h2>
                </div>
                <p className="text-lg text-white mt-30 lg-mt-20">Create an account & Start posting or hiring talents</p>
              </div>
            </div>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
        <img src="/images/shape/shape_03.svg" alt="" className="shapes shape_02" />
      </div>

      <section className="registration-section position-relative pt-100 lg-pt-80 pb-150 lg-pb-80">
        <div className="container">
          <div className="user-data-form">
            <div className="text-center">
              <h2>Create Account</h2>
            </div>
            <div className="form-wrapper m-auto">
              <ul className="nav nav-tabs border-0 w-100 mt-30" role="tablist">
                <li className="nav-item" role="presentation">
                  <button className="nav-link active" data-bs-toggle="tab" data-bs-target="#fc1" role="tab" onClick={() => setRegError('')}>Candidates</button>
                </li>
                <li className="nav-item" role="presentation">
                  <button className="nav-link" data-bs-toggle="tab" data-bs-target="#fc2" role="tab" onClick={() => setRegError('')}>Employer</button>
                </li>
              </ul>
              <div className="tab-content mt-40">
                <div className="tab-pane fade show active" role="tabpanel" id="fc1">
                  <form onSubmit={handleRegCandidate}>
                    {regError && <div className="alert alert-danger mb-20">{regError}</div>}
                    {successMsg && <div className="alert alert-success mb-20">{successMsg}</div>}
                    <div className="row">
                      <div className="col-md-6">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Name*</label>
                          <input type="text" placeholder="Rashed" value={regCandidate.name} onChange={e => setRegCandidate(p => ({ ...p, name: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Surname*</label>
                          <input type="text" placeholder="Kabir" value={regCandidate.surname} onChange={e => setRegCandidate(p => ({ ...p, surname: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Username*</label>
                          <input type="text" placeholder="rashedkabir" value={regCandidate.username} onChange={e => setRegCandidate(p => ({ ...p, username: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Email*</label>
                          <input type="email" placeholder="rshdkabir@gmail.com" value={regCandidate.email} onChange={e => setRegCandidate(p => ({ ...p, email: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Headline*</label>
                          <input type="text" placeholder="e.g. Senior Software Engineer" value={regCandidate.headline} onChange={e => setRegCandidate(p => ({ ...p, headline: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Profile photo (optional)</label>
                          <input type="file" accept="image/*" onChange={e => setRegCandidate(p => ({ ...p, profile: e.target.files?.[0] || null }))} />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-20">
                          <label>Password*</label>
                          <input type={showCandidatePassword ? "text" : "password"} placeholder="Enter Password" className="pass_log_id" value={regCandidate.password} onChange={e => setRegCandidate(p => ({ ...p, password: e.target.value }))} required />
                          <span className="placeholder_icon" onClick={() => setShowCandidatePassword(!showCandidatePassword)} style={{ cursor: 'pointer' }}>
                            <span className="passVicon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {showCandidatePassword ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/></svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16"><path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/><path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/><path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/></svg>
                              )}
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-20">
                          <label>Confirm Password*</label>
                          <input type={showCandidateConfirmPassword ? "text" : "password"} placeholder="Confirm Password" className="pass_log_id" value={regCandidate.confirmPassword} onChange={e => setRegCandidate(p => ({ ...p, confirmPassword: e.target.value }))} required />
                          <span className="placeholder_icon" onClick={() => setShowCandidateConfirmPassword(!showCandidateConfirmPassword)} style={{ cursor: 'pointer' }}>
                            <span className="passVicon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {showCandidateConfirmPassword ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/></svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16"><path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/><path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/><path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/></svg>
                              )}
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Bio (optional)</label>
                          <textarea rows="6" placeholder="Brief bio about yourself" value={regCandidate.bio} onChange={e => setRegCandidate(p => ({ ...p, bio: e.target.value }))} style={{ minHeight: '180px', width: '100%' }} />
                        </div>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={regLoading}>{regLoading ? 'Registering...' : 'Register'}</button>
                      </div>
                    </div>
                  </form>
                </div>
                <div className="tab-pane fade" role="tabpanel" id="fc2">
                  <form onSubmit={handleRegEmployer}>
                    {regError && <div className="alert alert-danger mb-20">{regError}</div>}
                    {successMsg && <div className="alert alert-success mb-20">{successMsg}</div>}
                    <div className="row">
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Company name*</label>
                          <input type="text" placeholder="e.g. Tech Solutions Inc." value={regEmployer.name} onChange={e => setRegEmployer(p => ({ ...p, name: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Username*</label>
                          <input type="text" placeholder="zubayerhasan" value={regEmployer.username} onChange={e => setRegEmployer(p => ({ ...p, username: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Email*</label>
                          <input type="email" placeholder="zubayerhasan@gmail.com" value={regEmployer.email} onChange={e => setRegEmployer(p => ({ ...p, email: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Country*</label>
                          <select value={regEmployer.countryId} onChange={e => setRegEmployer(p => ({ ...p, countryId: e.target.value, cityId: '' }))} required style={{ minHeight: '48px', minWidth: '100%' }}>
                            <option value="" disabled>Select Country</option>
                            {countries.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>City*</label>
                          <select value={regEmployer.cityId} onChange={e => setRegEmployer(p => ({ ...p, cityId: e.target.value }))} required disabled={!regEmployer.countryId} style={{ minHeight: '48px', minWidth: '100%' }}>
                            <option value="" disabled>Select City</option>
                            {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                          </select>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Employer Size*</label>
                          <select value={regEmployer.employeeSize} onChange={e => setRegEmployer(p => ({ ...p, employeeSize: e.target.value }))} required style={{ minHeight: '48px', minWidth: '100%' }}>
                            <option value="" disabled>Select Size</option>
                            <option value="1">1-10 employees</option>
                            <option value="2">11-50 employees</option>
                            <option value="3">51-200 employees</option>
                            <option value="4">201-500 employees</option>
                            <option value="5">500+ employees</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Logo (optional)</label>
                          <input type="file" accept="image/*" onChange={e => setRegEmployer(p => ({ ...p, profile: e.target.files?.[0] || null }))} />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-20">
                          <label>Password*</label>
                          <input type={showEmployerPassword ? "text" : "password"} placeholder="Enter Password" className="pass_log_id" value={regEmployer.password} onChange={e => setRegEmployer(p => ({ ...p, password: e.target.value }))} required />
                          <span className="placeholder_icon" onClick={() => setShowEmployerPassword(!showEmployerPassword)} style={{ cursor: 'pointer' }}>
                            <span className="passVicon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {showEmployerPassword ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/></svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16"><path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/><path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/><path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/></svg>
                              )}
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-20">
                          <label>Confirm Password*</label>
                          <input type={showEmployerConfirmPassword ? "text" : "password"} placeholder="Confirm Password" className="pass_log_id" value={regEmployer.confirmPassword} onChange={e => setRegEmployer(p => ({ ...p, confirmPassword: e.target.value }))} required />
                          <span className="placeholder_icon" onClick={() => setShowEmployerConfirmPassword(!showEmployerConfirmPassword)} style={{ cursor: 'pointer' }}>
                            <span className="passVicon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              {showEmployerConfirmPassword ? (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16"><path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8zM1.173 8a13.133 13.133 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.133 13.133 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5c-2.12 0-3.879-1.168-5.168-2.457A13.134 13.134 0 0 1 1.172 8z"/><path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0z"/></svg>
                              ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="#888" viewBox="0 0 16 16"><path d="M13.359 11.238C15.06 9.72 16 8 16 8s-3-5.5-8-5.5a7.028 7.028 0 0 0-2.79.588l.77.771A5.944 5.944 0 0 1 8 3.5c2.12 0 3.879 1.168 5.168 2.457A13.134 13.134 0 0 1 14.828 8c-.058.087-.122.183-.195.288-.335.48-.83 1.12-1.465 1.755-.165.165-.337.328-.517.486l.708.709z"/><path d="M11.297 9.176a3.5 3.5 0 0 0-4.474-4.474l.823.823a2.5 2.5 0 0 1 2.829 2.829l.822.822zm-2.943 1.299.822.822a3.5 3.5 0 0 1-4.474-4.474l.823.823a2.5 2.5 0 0 0 2.829 2.829z"/><path d="M3.35 5.47c-.18.16-.353.322-.518.487A13.134 13.134 0 0 0 1.172 8l.195.288c.335.48.83 1.12 1.465 1.755C4.121 11.332 5.881 12.5 8 12.5c.716 0 1.39-.133 2.02-.36l.77.772A7.029 7.029 0 0 1 8 13.5C3 13.5 0 8 0 8s.939-1.721 2.641-3.238l.708.709zm10.296 8.884-12-12 .708-.708 12 12-.708.708z"/></svg>
                              )}
                            </span>
                          </span>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>Company description*</label>
                          <textarea rows="6" placeholder="Brief company description (min. 5 characters)" value={regEmployer.bio} onChange={e => setRegEmployer(p => ({ ...p, bio: e.target.value }))} required minLength={5} style={{ minHeight: '180px', width: '100%' }} />
                        </div>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={regLoading}>{regLoading ? 'Registering...' : 'Register'}</button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <p className="text-center mt-10">Have an account? <a href="#" className="fw-500" onClick={(e) => { e.preventDefault(); openLoginModal(); }}>Sign In</a></p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Signup;
