import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { confirmEmail, resendConfirmationEmail } from '../api/authService';

const EmailConfirmation = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [resendEmail, setResendEmail] = useState('');
  const [resendStatus, setResendStatus] = useState('');
  const [resendLoading, setResendLoading] = useState(false);

  useEffect(() => {
    const userId = searchParams.get('userId');
    const token = searchParams.get('token');

    if (!userId || !token) {
      setStatus('missing-params');
      return;
    }

    const confirm = async () => {
      try {
        await confirmEmail(userId, token);
        setStatus('success');
      } catch (err) {
        setStatus('error');
        setError(err.message || 'Email confirmation failed');
      }
    };

    confirm();
  }, [searchParams]);

  const handleResend = async (e) => {
    e.preventDefault();
    if (!resendEmail) return;
    
    setResendLoading(true);
    setResendStatus('');
    try {
      await resendConfirmationEmail(resendEmail);
      setResendStatus('success');
    } catch (err) {
      setResendStatus('error');
      setError(err.message || 'Failed to resend email');
    } finally {
      setResendLoading(false);
    }
  };

  const openLoginModal = () => {
    const el = document.getElementById('loginModal');
    if (el && window.bootstrap?.Modal) window.bootstrap.Modal.getOrCreateInstance(el).show();
  };

  return (
    <>
      <div className="inner-banner-one position-relative">
        <div className="container">
          <div className="position-relative">
            <div className="row">
              <div className="col-xl-6 m-auto text-center">
                <div className="title-two">
                  <h2 className="text-white">Email Confirmation</h2>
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
            <div className="form-wrapper m-auto text-center">
              {status === 'loading' && (
                <div className="py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-3">Verifying your email...</p>
                </div>
              )}

              {status === 'success' && (
                <div className="py-5">
                  <div className="mb-4">
                    <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '64px' }}></i>
                  </div>
                  <h3 className="text-success mb-3">Email Confirmed!</h3>
                  <p className="mb-4">Your email has been successfully verified. You can now sign in to your account.</p>
                  <button className="btn-eleven fw-500 tran3s" onClick={openLoginModal}>
                    Sign In
                  </button>
                </div>
              )}

              {status === 'error' && (
                <div className="py-5">
                  <div className="mb-4">
                    <i className="bi bi-x-circle-fill text-danger" style={{ fontSize: '64px' }}></i>
                  </div>
                  <h3 className="text-danger mb-3">Confirmation Failed</h3>
                  <p className="text-muted mb-4">{error}</p>
                  
                  <div className="mt-5 pt-4 border-top">
                    <h5 className="mb-3">Didn't receive the email?</h5>
                    <form onSubmit={handleResend} className="d-flex gap-2 justify-content-center flex-wrap">
                      <input
                        type="email"
                        className="form-control"
                        style={{ maxWidth: '300px' }}
                        placeholder="Enter your email"
                        value={resendEmail}
                        onChange={(e) => setResendEmail(e.target.value)}
                        required
                      />
                      <button type="submit" className="btn-eleven fw-500 tran3s" disabled={resendLoading}>
                        {resendLoading ? 'Sending...' : 'Resend Email'}
                      </button>
                    </form>
                    {resendStatus === 'success' && (
                      <div className="alert alert-success mt-3">Confirmation email sent! Check your inbox.</div>
                    )}
                    {resendStatus === 'error' && (
                      <div className="alert alert-danger mt-3">{error}</div>
                    )}
                  </div>
                </div>
              )}

              {status === 'missing-params' && (
                <div className="py-5">
                  <div className="mb-4">
                    <i className="bi bi-envelope-exclamation text-warning" style={{ fontSize: '64px' }}></i>
                  </div>
                  <h3 className="mb-3">Invalid Confirmation Link</h3>
                  <p className="text-muted mb-4">The confirmation link is invalid or expired.</p>
                  
                  <div className="mt-5 pt-4 border-top">
                    <h5 className="mb-3">Request a new confirmation email</h5>
                    <form onSubmit={handleResend} className="d-flex gap-2 justify-content-center flex-wrap">
                      <input
                        type="email"
                        className="form-control"
                        style={{ maxWidth: '300px' }}
                        placeholder="Enter your email"
                        value={resendEmail}
                        onChange={(e) => setResendEmail(e.target.value)}
                        required
                      />
                      <button type="submit" className="btn-eleven fw-500 tran3s" disabled={resendLoading}>
                        {resendLoading ? 'Sending...' : 'Resend Email'}
                      </button>
                    </form>
                    {resendStatus === 'success' && (
                      <div className="alert alert-success mt-3">Confirmation email sent! Check your inbox.</div>
                    )}
                    {resendStatus === 'error' && (
                      <div className="alert alert-danger mt-3">{error}</div>
                    )}
                  </div>
                </div>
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

export default EmailConfirmation;
