import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { registerCandidate, registerEmployer } from '../api/authService';
import { API_BASE } from '../api/config';

const Signup = () => {
  const [regCandidate, setRegCandidate] = useState({ name: '', surname: '', username: '', email: '', password: '', confirmPassword: '', headline: '', bio: '', profile: null });
  const [regEmployer, setRegEmployer] = useState({ name: '', username: '', email: '', password: '', confirmPassword: '', bio: '', cityId: '', profile: null });
  const [cities, setCities] = useState([]);
  const [regError, setRegError] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    fetch(`${API_BASE}/Cities`)
      .then(res => res.ok ? res.json() : [])
      .then(d => setCities(Array.isArray(d) ? d : []))
      .catch(() => setCities([]));
  }, []);

  const openLoginModal = () => {
    const el = document.getElementById('loginModal');
    if (el && window.bootstrap?.Modal) window.bootstrap.Modal.getOrCreateInstance(el).show();
  };

  const handleRegCandidate = async (e) => {
    e.preventDefault();
    setRegError('');
    setSuccessMsg('');
    setRegLoading(true);
    try {
      await registerCandidate(regCandidate);
      setSuccessMsg('Registration successful! You can now sign in.');
      setRegCandidate({ name: '', surname: '', username: '', email: '', password: '', confirmPassword: '', headline: '', bio: '', profile: null });
      setTimeout(openLoginModal, 500);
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
    const cityId = Number(regEmployer.cityId) || 0;
    if (cityId <= 0) {
      setRegError('Please select a city');
      return;
    }
    setRegLoading(true);
    try {
      await registerEmployer({ ...regEmployer, cityId });
      setSuccessMsg('Registration successful! You can now sign in.');
      setRegEmployer({ name: '', username: '', email: '', password: '', confirmPassword: '', bio: '', cityId: '', profile: null });
      setTimeout(openLoginModal, 500);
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
                          <label>Bio (optional)</label>
                          <textarea rows="2" placeholder="Short bio" value={regCandidate.bio} onChange={e => setRegCandidate(p => ({ ...p, bio: e.target.value }))} />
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
                          <input type="password" placeholder="Enter Password" className="pass_log_id" value={regCandidate.password} onChange={e => setRegCandidate(p => ({ ...p, password: e.target.value }))} required />
                          <span className="placeholder_icon"><span className="passVicon"><img src="/images/icon/icon_60.svg" alt="" /></span></span>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-20">
                          <label>Confirm Password*</label>
                          <input type="password" placeholder="Confirm Password" value={regCandidate.confirmPassword} onChange={e => setRegCandidate(p => ({ ...p, confirmPassword: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="agreement-checkbox d-flex justify-content-between align-items-center">
                          <div>
                            <input type="checkbox" id="remember" required />
                            <label htmlFor="remember">By hitting the "Register" button, you agree to the <a href="#">Terms conditions</a> & <a href="#">Privacy Policy</a></label>
                          </div>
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
                          <label>Company/Name*</label>
                          <input type="text" placeholder="Zubayer Hasan" value={regEmployer.name} onChange={e => setRegEmployer(p => ({ ...p, name: e.target.value }))} required />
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
                          <label>Bio*</label>
                          <textarea rows="3" placeholder="Company description (min 5 chars)" value={regEmployer.bio} onChange={e => setRegEmployer(p => ({ ...p, bio: e.target.value }))} required minLength={5} />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-25">
                          <label>City*</label>
                          <select value={regEmployer.cityId} onChange={e => setRegEmployer(p => ({ ...p, cityId: e.target.value }))} required>
                            <option value="">Select City</option>
                            {cities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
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
                          <input type="password" placeholder="Enter Password" className="pass_log_id" value={regEmployer.password} onChange={e => setRegEmployer(p => ({ ...p, password: e.target.value }))} required />
                          <span className="placeholder_icon"><span className="passVicon"><img src="/images/icon/icon_60.svg" alt="" /></span></span>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta position-relative mb-20">
                          <label>Confirm Password*</label>
                          <input type="password" placeholder="Confirm Password" value={regEmployer.confirmPassword} onChange={e => setRegEmployer(p => ({ ...p, confirmPassword: e.target.value }))} required />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="agreement-checkbox d-flex justify-content-between align-items-center">
                          <div>
                            <input type="checkbox" id="remember2" required />
                            <label htmlFor="remember2">By hitting the "Register" button, you agree to the <a href="#">Terms conditions</a> & <a href="#">Privacy Policy</a></label>
                          </div>
                        </div>
                      </div>
                      <div className="col-12">
                        <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={regLoading}>{regLoading ? 'Registering...' : 'Register'}</button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
              <div className="d-flex align-items-center mt-30 mb-10">
                <div className="line"></div>
                <span className="pe-3 ps-3">OR</span>
                <div className="line"></div>
              </div>
              <div className="row">
                <div className="col-sm-6">
                  <a href="#" className="social-use-btn d-flex align-items-center justify-content-center tran3s w-100 mt-10">
                    <img src="/images/icon/google.png" alt="" />
                    <span className="ps-2">Signup with Google</span>
                  </a>
                </div>
                <div className="col-sm-6">
                  <a href="#" className="social-use-btn d-flex align-items-center justify-content-center tran3s w-100 mt-10">
                    <img src="/images/icon/facebook.png" alt="" />
                    <span className="ps-2">Signup with Facebook</span>
                  </a>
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
