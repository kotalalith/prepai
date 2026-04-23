import React from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { ArrowRight, Sparkles, Target, Trophy, Laptop, Users, Search, Cpu, Layout } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="badge tuf-yellow">
            <Sparkles size={14} className="badge-icon" />
            <span>#1 RESOURCE FOR DSA & INTERVIEWS</span>
          </div>
          <h1>
            Master Careers with <span className="gradient-text-yellow">Industrial Core</span>
          </h1>
          <p className="hero-subtitle">
            The most structured industrial-standard platform to learn, practice, and crack technical interviews. Powered by our proprietary Neural Engine.
          </p>
          <div className="hero-actions">
            <NavLink to="/dashboard" className="btn btn-primary-yellow">
              Start Professional Prep <ArrowRight size={20} />
            </NavLink>
            <NavLink to="/dashboard" className="btn btn-secondary glass">
              Scan Technical Docs
            </NavLink>
          </div>
          <div className="social-proof">
            <div className="stat">
              <b>1M+</b>
              <span>YouTube Community</span>
            </div>
            <div className="stat">
              <b>500k+</b>
              <span>Monthly Users</span>
            </div>
            <div className="stat">
              <b>10k+</b>
              <span>Placements</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="visual-wrapper">
            <div className="floating-card c1 glass">
              <Laptop color="#facd13" />
              <span>SDE Sheet</span>
            </div>
            <div className="floating-card c2 glass">
              <Target color="#3a86ff" />
              <span>Blind 75</span>
            </div>
            <div className="floating-card c3 glass">
              <Trophy color="#00f5d4" />
              <span>A2Z Course</span>
            </div>
            <div className="main-visual glass">
              <div className="visual-header">
                <div className="v-dot red"></div>
                <div className="v-dot yellow"></div>
                <div className="v-dot green"></div>
              </div>
              <div className="visual-body">
                <div className="code-snippet">
                  <span className="c-keyword">function</span> <span className="c-func">solve</span>() {'{'}
                  <br />
                  &nbsp;&nbsp;<span className="c-comment">// Mastering DSA...</span>
                  <br />
                  &nbsp;&nbsp;<span className="c-keyword">return</span> <span className="c-string">"Dream Job"</span>;
                  <br />
                  {'}'}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="courses-section container section-padding">
        <div className="section-header">
          <h2>Our <span className="gradient-text-yellow">Flagship Sheets</span></h2>
          <p>Carefully curated problem sets that actually help you crack the interview.</p>
        </div>

        <div className="courses-grid">
          {[
            {
              title: 'Industrial Neural Engine',
              desc: 'Upload your technical docs and get an industrial roadmap tailored specifically to your experience.',
              count: 'Proprietary Core',
              color: '#facd13'
            },
            {
              title: 'Industrial SDE Sheet',
              desc: 'The legendary sheet for last-minute placement preparation across 30+ job roles.',
              count: '180 Problems',
              color: '#3a86ff'
            },
            {
              title: 'System Design Vault',
              desc: 'Master scalable architecture patterns used by top-tier tech companies.',
              count: '50+ Case Studies',
              color: '#00f5d4'
            }
          ].map((course, i) => (
            <motion.div
              key={i}
              className="course-card glass"
              whileHover={{ translateY: -10 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="course-accent" style={{ background: course.color }}></div>
              <h3>{course.title}</h3>
              <p>{course.desc}</p>
              <div className="course-footer">
                <span className="count">{course.count}</span>
                <NavLink to="/dashboard" className="explore-link">
                  Explore <ArrowRight size={14} />
                </NavLink>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="ai-intelligence-viz container section-padding">
        <div className="viz-card glass">
          <div className="viz-header">
            <div className="pulse-dot"></div>
            <h3>Proprietary Neural Mapping</h3>
          </div>
          <div className="viz-content">
            <div className="viz-node active">
              <div className="node-icon"><Search size={20} /></div>
              <span>Semantic Scan</span>
            </div>
            <div className="viz-line"></div>
            <div className="viz-node">
              <div className="node-icon"><Cpu size={20} /></div>
              <span>Schema Mapping</span>
            </div>
            <div className="viz-line"></div>
            <div className="viz-node">
              <div className="node-icon"><Layout size={20} /></div>
              <span>Industrial Roadmap</span>
            </div>
          </div>
          <div className="viz-footer">
            <p>99.8% Accuracy in Role Matching across 30+ Job Domains</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;