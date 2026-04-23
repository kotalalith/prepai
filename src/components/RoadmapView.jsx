import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, CheckCircle2 } from 'lucide-react';
import './RoadmapView.css';

const RoadmapView = ({ role, onClose }) => {
  if (!role) return null;

  return (
    <motion.div 
      className="roadmap-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="roadmap-modal glass"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
      >
        <button className="close-modal" onClick={onClose}>
          <X size={24} />
        </button>

        <header className="roadmap-header">
          <span className="gradient-text" style={{ fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase' }}>
            {role.category}
          </span>
          <h2>{role.title} Roadmap</h2>
          <p>{role.description}</p>
        </header>

        <div className="roadmap-timeline">
          {role.roadmap.map((step, index) => (
            <motion.div 
              key={index} 
              className="roadmap-step"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="step-number">{step.step}</div>
              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="roadmap-actions">
          <button className="btn btn-primary glow" onClick={onClose}>
            Start Practicing Now <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default RoadmapView;
