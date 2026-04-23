import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Filter, PlayCircle, 
  ChevronRight, Bookmark, Lock,
  Globe, Cpu, Database, Layout, 
  ExternalLink, Sparkles, Clock, Star
} from 'lucide-react';
import './Library.css';

const Library = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  const [activeFilter, setActiveFilter] = useState('All');

  const roles = [
    { id: 1, title: 'Frontend Developer', count: 124, icon: <Layout />, color: '#0070f3' },
    { id: 2, title: 'Backend Engineer', count: 86, icon: <Database />, color: '#7928ca' },
    { id: 3, title: 'Full Stack Ninja', count: 210, icon: <Globe />, color: '#00ff88' },
    { id: 4, title: 'System Architect', count: 42, icon: <Cpu />, color: '#ff0080' },
  ];

  const resources = [
    { 
      id: 1, 
      company: 'Google', 
      title: 'Top 50 Data Structures & Algorithms', 
      type: 'Q&A List', 
      level: 'Advanced',
      role: 'Full Stack Ninja',
      locked: false 
    },
    { 
      id: 2, 
      company: 'Amazon', 
      title: 'Leadership Principles Mock Set', 
      type: 'Behavioral', 
      level: 'Expert',
      role: 'System Architect',
      locked: false 
    },
    { 
      id: 3, 
      company: 'Meta', 
      title: 'System Design for Scale', 
      type: 'Case Study', 
      level: 'Mid-Senior',
      role: 'Backend Engineer',
      locked: true 
    },
    { 
      id: 4, 
      company: 'Netflix', 
      title: 'JavaScript Deep Dive: V8 Engine', 
      type: 'Technical', 
      level: 'Advanced',
      role: 'Frontend Developer',
      locked: true 
    },
    { 
      id: 5, 
      company: 'Uber', 
      title: 'L5 System Design: Real-time Tracking', 
      type: 'Case Study', 
      level: 'Expert',
      role: 'Backend Engineer',
      locked: false 
    },
    { 
      id: 6, 
      company: 'Apple', 
      title: 'SwiftUI & Accessibility Patterns', 
      type: 'UI/UX', 
      level: 'Intermediate',
      role: 'Frontend Developer',
      locked: false 
    },
    { 
      id: 7, 
      company: 'Microsoft', 
      title: 'Azure Cloud Architecture Patterns', 
      type: 'Technical', 
      level: 'Expert',
      role: 'System Architect',
      locked: false 
    },
    { 
      id: 8, 
      company: 'Stripe', 
      title: 'API Design Best Practices', 
      type: 'Technical', 
      level: 'Advanced',
      role: 'Backend Engineer',
      locked: false 
    }
  ];

  const filteredResources = useMemo(() => {
    return resources.filter(res => {
      const matchesSearch = res.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           res.company.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRole = selectedRole === 'All' || res.role === selectedRole;
      return matchesSearch && matchesRole;
    });
  }, [searchQuery, selectedRole]);

  return (
    <div className="library-page container">
      <header className="library-header">
        <div className="header-text">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="vault-badge">INTERVIEW ARCHIVE</span>
            <h1>Knowledge <span className="gradient-text">Vault</span></h1>
            <p>Curated role-specific learning paths and company interview archives.</p>
          </motion.div>
        </div>
        <div className="search-bar glass">
          <Search size={20} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search roles, companies, or topics..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button className="clear-search" onClick={() => setSearchQuery('')}>×</button>
          )}
        </div>
      </header>

      <section className="role-sections">
        <div className="section-title">
          <h2>Prepare by <span className="gradient-text">Role</span></h2>
          <button className="view-all" onClick={() => setSelectedRole('All')}>
            {selectedRole === 'All' ? 'Showing All' : 'Reset Filters'} <ChevronRight size={16} />
          </button>
        </div>
        <div className="role-grid">
          {roles.map((role) => (
            <motion.div 
              key={role.id} 
              className={`role-card glass ${selectedRole === role.title ? 'active' : ''}`}
              whileHover={{ scale: 1.05, y: -5 }}
              onClick={() => setSelectedRole(selectedRole === role.title ? 'All' : role.title)}
            >
              <div className="role-icon" style={{ backgroundColor: `${role.color}15`, color: role.color }}>
                {role.icon}
              </div>
              <div className="role-info">
                <h3>{role.title}</h3>
                <p>{role.count} resources</p>
              </div>
              <button className="role-action">
                {selectedRole === role.title ? <Star size={20} fill={role.color} /> : <PlayCircle size={24} />}
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="library-content-grid">
        <section className="resource-section">
          <div className="section-title">
            <div className="title-group">
              <h2>Archive <span className="gradient-text">Resources</span></h2>
              <span className="count-badge">{filteredResources.length} Found</span>
            </div>
            <div className="filters-row">
              {['All', 'Technical', 'Case Study', 'Behavioral'].map(f => (
                <button 
                  key={f} 
                  className={`filter-chip ${activeFilter === f ? 'active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          
          <div className="resource-list">
            <AnimatePresence>
              {filteredResources.length > 0 ? (
                filteredResources.map((res) => (
                  <motion.div 
                    key={res.id} 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className={`resource-item glass ${res.locked ? 'locked' : ''}`}
                  >
                    <div className="res-company-logo">
                      {res.company[0]}
                    </div>
                    <div className="res-details">
                      <div className="res-meta">
                        <span className="res-company">{res.company}</span>
                        <span className="res-level">
                          <Clock size={12} style={{ marginRight: '4px' }} />
                          {res.level}
                        </span>
                      </div>
                      <h3 className="res-title">{res.title}</h3>
                      <div className="res-tags">
                        <span className="res-type">{res.type}</span>
                        <span className="res-role-tag">#{res.role}</span>
                      </div>
                    </div>
                    <div className="res-actions">
                      <button className="bookmark-btn"><Bookmark size={18} /></button>
                      <button className={`open-btn ${res.locked ? 'btn-premium' : 'btn-primary'}`}>
                        {res.locked ? <Lock size={16} /> : <ExternalLink size={16} />}
                        <span>{res.locked ? 'Premium' : 'Open'}</span>
                      </button>
                    </div>
                  </motion.div>
                ))
              ) : (
                <div className="no-results glass">
                  <Sparkles size={40} color="#facd13" />
                  <h3>No resources found</h3>
                  <p>Try adjusting your search or role filters.</p>
                  <button className="btn btn-secondary" onClick={() => { setSearchQuery(''); setSelectedRole('All'); }}>Clear All Filters</button>
                </div>
              )}
            </AnimatePresence>
          </div>
        </section>

        <aside className="library-sidebar">
          <div className="sidebar-card glass">
            <h3>Trending Now</h3>
            <div className="trending-list">
              {[
                'System Design for Scale',
                'Frontend Masterclass',
                'Backend Security 101'
              ].map((t, i) => (
                <div key={i} className="trending-item">
                  <span className="t-num">0{i+1}</span>
                  <p>{t}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-card glass featured">
            <Sparkles className="feature-icon" />
            <h3>Premium Access</h3>
            <p>Unlock 500+ case studies from FAANG companies.</p>
            <button className="btn btn-primary full-width">Go Premium</button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Library;
