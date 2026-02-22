import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { forgotPassword, resetPassword } from '../api/authService';

const ForgotPassword = () => {
  const [searchParams] = useSearchParams();
  const emailFromLink = searchParams.get('email') || '';
  const tokenFromLink = searchParams.get('token') || '';
  const isResetMode = useMemo(() => Boolean(emailFromLink && tokenFromLink), [emailFromLink, tokenFromLink]);

  const [email, setEmail] = useState(emailFromLink);
  const [newPassword, setNewPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const handleForgotSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setStatus('');
    try {
      await forgotPassword(email);
      setStatus('If this email exists, a reset link has been sent. Please check your inbox.');
    } catch (err) {
      setError(err.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setStatus('');
    try {
      await resetPassword(emailFromLink, tokenFromLink, newPassword);
      setStatus('Password reset successful. You can now sign in with your new password.');
      setNewPassword('');
    } catch (err) {
      setError(err.message || 'Failed to reset password');
    } finally {
      setLoading(false);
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
                  <h2 className="text-white">{isResetMode ? 'Reset Password' : 'Forgot Password'}</h2>
                </div>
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
            <div className="form-wrapper m-auto">
              {status && <div className="alert alert-success mb-20">{status}</div>}
              {error && <div className="alert alert-danger mb-20">{error}</div>}

              {!isResetMode ? (
                <form onSubmit={handleForgotSubmit}>
                  <div className="input-group-meta position-relative mb-25">
                    <label>Email*</label>
                    <input
                      type="email"
                      placeholder="Enter your account email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={loading}>
                    {loading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleResetSubmit}>
                  <div className="input-group-meta position-relative mb-25">
                    <label>Email</label>
                    <input type="email" value={emailFromLink} disabled />
                  </div>
                  <div className="input-group-meta position-relative mb-25">
                    <label>New Password*</label>
                    <input
                      type="password"
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      minLength={8}
                    />
                  </div>
                  <button type="submit" className="btn-eleven fw-500 tran3s d-block mt-20" disabled={loading}>
                    {loading ? 'Resetting...' : 'Reset Password'}
                  </button>
                </form>
              )}

              <p className="text-center mt-4">
                <Link to="/" className="fw-500">Back to Home</Link>
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ForgotPassword;
