import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Compass, ArrowRight, Code, Palette, Database } from 'lucide-react';
import './RoleSelector.css';

const RoleSelector = ({ onSelect }) => {
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/roles');
        const data = await response.json();
        setRoles(data);
      } catch (error) {
        console.error('Error fetching roles:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchRoles();
  }, []);

  const getIcon = (category) => {
    switch (category) {
      case 'Engineering': return <Code size={20} />;
      case 'Design': return <Palette size={20} />;
      default: return <Database size={20} />;
    }
  };

  if (loading) return <div>Loading paths...</div>;

  return (
    <div className="role-selector">
      <h2><Compass className="head-icon" /> Choose your <span className="gradient-text">Learning Path</span></h2>
      <div className="roles-scroll">
        {roles.map((role) => (
          <motion.div 
            key={role._id}
            className="role-card glass"
            whileHover={{ scale: 1.02 }}
            onClick={() => onSelect(role)}
          >
            <div className="role-cat">
              {getIcon(role.category)}
              <span>{role.category}</span>
            </div>
            <h3 className="role-title">{role.title}</h3>
            <p className="role-desc">{role.description}</p>
            <div className="start-path">
              View Roadmap <ArrowRight size={14} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default RoleSelector;
