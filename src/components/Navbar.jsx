import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Mic2, Code2, BookOpen, BarChart3, UserCircle, Zap, Bookmark, User, Settings, LogOut } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [user, setUser] = React.useState(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    const profile = JSON.parse(localStorage.getItem('profile') || '{}');
    if (profile.result) setUser(profile.result);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('profile');
    setUser(null);
    setShowDropdown(false);
    navigate('/login');
  };

  return (
    <nav className="navbar glass">
      <div className="nav-container">
        <NavLink to="/" className="nav-logo">
          <Zap className="logo-icon" fill="currentColor" />
          <span>PrepAI</span>
        </NavLink>
        
        <div className="nav-links">
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/mock-interview" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Mic2 size={20} />
            <span>Mock Round</span>
          </NavLink>
          <NavLink to="/coding" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <Code2 size={20} />
            <span>Coding</span>
          </NavLink>
          <NavLink to="/library" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <BookOpen size={20} />
            <span>Library</span>
          </NavLink>
          <NavLink to="/analytics" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            <BarChart3 size={20} />
            <span>Stats</span>
          </NavLink>
        </div>

        <div className="nav-profile">
          <button 
            className="profile-btn glass"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            {user?.picture ? (
              <img src={user.picture} alt="Avatar" className="nav-avatar-mini" />
            ) : (
              <UserCircle size={24} />
            )}
            <span>{user ? user.firstName : 'Guest'}</span>
          </button>

          {showDropdown && (
            <div className="profile-dropdown glass">
              <NavLink to="/profile" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                <User size={18} />
                <span>Profile</span>
              </NavLink>
              <NavLink to="/saved" className="dropdown-item" onClick={() => setShowDropdown(false)}>
                <Bookmark size={18} />
                <span>Saved Items</span>
              </NavLink>
              <div className="dropdown-item" onClick={handleLogout} style={{ color: '#ff4d4d' }}>
                <LogOut size={18} />
                <span>Logout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
