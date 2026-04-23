import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Lock, Camera, Check, ShieldCheck, LogOut, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem('profile') || '{}');
    if (profile.result) {
      setUser(profile.result);
      setFirstName(profile.result.firstName);
      setLastName(profile.result.lastName);
      setEmail(profile.result.email);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await fetch(`http://localhost:5000/api/user/update/${user._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, password })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Update failed');

      // Update local storage
      const oldProfile = JSON.parse(localStorage.getItem('profile'));
      localStorage.setItem('profile', JSON.stringify({ ...oldProfile, result: data.result }));
      
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('profile');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="profile-page container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="profile-card glass"
      >
        <div className="profile-header">
          <button className="back-btn" onClick={() => navigate(-1)}>
            <ArrowLeft size={18} />
          </button>
          <h2>Profile Settings</h2>
          <button className="logout-btn-top" onClick={handleLogout}>
            <LogOut size={16} /> Logout
          </button>
        </div>

        <div className="profile-content">
          <div className="profile-avatar-section">
            <div className="avatar-wrapper">
              {user.picture ? (
                <img src={user.picture} alt="Avatar" className="avatar-img" />
              ) : (
                <div className="avatar-placeholder">{firstName[0]}</div>
              )}
              <div className="camera-overlay">
                <Camera size={16} />
              </div>
            </div>
            <div className="profile-meta">
              <h3>{firstName} {lastName}</h3>
              <p>{email}</p>
              <div className="verified-badge">
                <ShieldCheck size={14} /> Verified Student
              </div>
            </div>
          </div>

          <form onSubmit={handleUpdate} className="profile-form">
            <div className="form-row">
              <div className="input-group">
                <label>First Name</label>
                <div className="input-with-icon">
                  <User size={16} />
                  <input type="text" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
                </div>
              </div>
              <div className="input-group">
                <label>Last Name</label>
                <div className="input-with-icon">
                  <User size={16} />
                  <input type="text" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
                </div>
              </div>
            </div>

            <div className="input-group">
              <label>Email Address</label>
              <div className="input-with-icon">
                <Mail size={16} />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
            </div>

            <div className="input-group">
              <label>New Password (Leave blank to keep current)</label>
              <div className="input-with-icon">
                <Lock size={16} />
                <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
            </div>

            {error && <div className="error-msg">{error}</div>}
            
            <div className="form-footer">
              <button type="submit" className="save-btn" disabled={loading}>
                {loading ? 'Saving...' : success ? <><Check size={16} /> Saved!</> : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
