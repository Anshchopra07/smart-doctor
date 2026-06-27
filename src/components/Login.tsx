import React, { useState } from 'react';
import { Mail, Phone, Lock, Heart, CheckCircle2, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { Role } from '../context/AppContext';

export const Login: React.FC = () => {
  const { login } = useApp();
  const [activeRole, setActiveRole] = useState<Role>('patient');
  const [loginMethod, setLoginMethod] = useState<'email' | 'phone'>('email');
  
  // Form states
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [patientName, setPatientName] = useState('Sarah Johnson');
  const [isRegistering, setIsRegistering] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  
  // OTP simulation states
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeRole === 'patient' && loginMethod === 'phone') {
      // Simulate sending OTP
      setShowOtpModal(true);
      setOtpError('');
    } else {
      // Direct login for other methods
      const identifier = loginMethod === 'email' ? email || 'sarah.j@example.com' : phone || '+1 (555) 019-2834';
      login(activeRole, identifier, activeRole === 'patient' ? patientName : undefined);
    }
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === '1234' || otpCode === '') {
      setShowOtpModal(false);
      login(activeRole, phone || '+1 (555) 019-2834', patientName);
    } else {
      setOtpError('Invalid OTP code. Use 1234 to log in.');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate successful registration and auto log in
    login(activeRole, regEmail || 'newuser@example.com', regName || 'Sarah Johnson');
  };

  return (
    <div className="login-bg">
      <div className="login-logo">
        <Heart size={32} fill="white" strokeWidth={1.5} />
      </div>
      
      <div style={{ textAlign: 'center', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '26px', margin: '0 0 4px 0', fontFamily: 'var(--font-heading)' }}>HEALTHCARE</h1>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Smart Doctor System</p>
      </div>

      <div className="card" style={{ width: '100%', padding: '24px', borderRadius: '24px' }}>
        {/* Role tabs */}
        <div className="login-tabs">
          <button 
            type="button" 
            className={`login-tab ${activeRole === 'patient' ? 'active' : ''}`}
            onClick={() => { setActiveRole('patient'); setIsRegistering(false); }}
          >
            Patient
          </button>
          <button 
            type="button" 
            className={`login-tab ${activeRole === 'doctor' ? 'active' : ''}`}
            onClick={() => { setActiveRole('doctor'); setIsRegistering(false); }}
          >
            Doctor
          </button>
          <button 
            type="button" 
            className={`login-tab ${activeRole === 'admin' ? 'active' : ''}`}
            onClick={() => { setActiveRole('admin'); setIsRegistering(false); }}
          >
            Admin
          </button>
        </div>

        {!isRegistering ? (
          <form onSubmit={handleSubmit}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px', textAlign: 'left' }}>
              Welcome back, {activeRole === 'patient' ? 'Patient' : activeRole === 'doctor' ? 'Doctor' : 'Administrator'}
            </h3>

            {/* Email/Phone subtabs (only for Patient) */}
            {activeRole === 'patient' && (
              <div className="login-subtabs">
                <button
                  type="button"
                  className={`login-subtab ${loginMethod === 'email' ? 'active' : ''}`}
                  onClick={() => setLoginMethod('email')}
                >
                  <Mail size={12} style={{ marginRight: '4px', display: 'inline' }} /> Email
                </button>
                <button
                  type="button"
                  className={`login-subtab ${loginMethod === 'phone' ? 'active' : ''}`}
                  onClick={() => setLoginMethod('phone')}
                >
                  <Phone size={12} style={{ marginRight: '4px', display: 'inline' }} /> Phone
                </button>
              </div>
            )}

            {activeRole === 'patient' && (
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <User size={16} style={{ position: 'absolute', left: '12px', top: '15px', color: 'var(--text-muted)' }} />
                  <input
                    type="text"
                    className="form-input"
                    style={{ paddingLeft: '38px' }}
                    placeholder="Enter your name"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            {loginMethod === 'email' || activeRole !== 'patient' ? (
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <div style={{ position: 'relative' }}>
                  <Mail size={16} style={{ position: 'absolute', left: '12px', top: '15px', color: 'var(--text-muted)' }} />
                  <input
                    type="email"
                    className="form-input"
                    style={{ paddingLeft: '38px' }}
                    placeholder={
                      activeRole === 'doctor' 
                        ? 'emily.chen@cityhospital.com' 
                        : activeRole === 'admin' 
                        ? 'admin@smartdoctor.com' 
                        : 'Enter your email'
                    }
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>
            ) : (
              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <Phone size={16} style={{ position: 'absolute', left: '12px', top: '15px', color: 'var(--text-muted)' }} />
                  <input
                    type="tel"
                    className="form-input"
                    style={{ paddingLeft: '38px' }}
                    placeholder="+1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">Password</label>
              <div style={{ position: 'relative' }}>
                <Lock size={16} style={{ position: 'absolute', left: '12px', top: '15px', color: 'var(--text-muted)' }} />
                <input
                  type="password"
                  className="form-input"
                  style={{ paddingLeft: '38px' }}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <input type="checkbox" defaultChecked /> Remember me
              </label>
              <a href="#forgot" style={{ fontSize: '13px', color: 'var(--primary)', textDecoration: 'none', fontWeight: '500' }}>
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary">
              Login
            </button>

            {activeRole === 'patient' && (
              <p style={{ marginTop: '20px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                Don't have an account?{' '}
                <button
                  type="button"
                  style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }}
                  onClick={() => setIsRegistering(true)}
                >
                  Register Now
                </button>
              </p>
            )}
          </form>
        ) : (
          <form onSubmit={handleRegisterSubmit}>
            <h3 style={{ fontSize: '18px', marginBottom: '16px', textAlign: 'left' }}>Create Account</h3>

            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="Sarah Johnson"
                value={regName}
                onChange={(e) => setRegName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-input"
                placeholder="sarah.j@example.com"
                value={regEmail}
                onChange={(e) => setRegEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-input"
                placeholder="+1 (555) 019-2834"
                value={regPhone}
                onChange={(e) => setRegPhone(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Create password"
                value={regPassword}
                onChange={(e) => setRegPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Register Now
            </button>

            <p style={{ marginTop: '20px', fontSize: '13px', color: 'var(--text-secondary)' }}>
              Already have an account?{' '}
              <button
                type="button"
                style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: '600', cursor: 'pointer' }}
                onClick={() => setIsRegistering(false)}
              >
                Login Now
              </button>
            </p>
          </form>
        )}
      </div>

      {/* OTP verification simulated modal */}
      {showOtpModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ borderRadius: '24px', marginBottom: '20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '16px' }}>
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 12px auto'
                }}
              >
                <CheckCircle2 size={24} />
              </div>
              <h3 style={{ fontSize: '18px', marginBottom: '4px' }}>Verify Phone OTP</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                We've simulated sending a code to {phone || 'your phone number'}.
              </p>
              <div
                style={{
                  marginTop: '8px',
                  padding: '8px',
                  backgroundColor: 'var(--success-light)',
                  borderRadius: '8px',
                  fontSize: '12px',
                  color: 'var(--success-text)',
                  fontWeight: '600'
                }}
              >
                Simulated OTP code is: 1234
              </div>
            </div>

            <form onSubmit={handleOtpVerify}>
              <div className="form-group" style={{ textAlign: 'center' }}>
                <input
                  type="text"
                  className="form-input"
                  style={{ textAlign: 'center', letterSpacing: '12px', fontSize: '20px', fontWeight: '700' }}
                  maxLength={4}
                  placeholder="••••"
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  required
                />
                {otpError && (
                  <p style={{ color: 'var(--danger)', fontSize: '12px', marginTop: '6px' }}>{otpError}</p>
                )}
              </div>

              <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                <button type="button" className="btn btn-secondary" onClick={() => setShowOtpModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Verify & Login
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
