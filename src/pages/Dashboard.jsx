import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Upload, FileText, CheckCircle2, 
  TrendingUp, Clock, Calendar, 
  Briefcase, Code, BrainCircuit, Trophy, Award,
  Monitor, Database, Palette, BarChart3,
  Globe, Shield, Cpu, Cloud, Settings,
  Users, Target, ShoppingBag, PieChart,
  Search, PenTool, Layout, Layers, Bookmark, Zap, AlertTriangle, RefreshCcw, ArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { extractTextFromPdf } from '../utils/pdfExtractor';
import { chatWithOllama } from '../services/ollamaService';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [resume, setResume] = useState(null);

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem('profile') || '{}');
    if (profile.result) setUser(profile.result);
  }, []);

  const [analyzing, setAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [selectedRole, setSelectedRole] = useState('Software Developer');
  const [error, setError] = useState(null);

  const JOB_ROLES = [
    {
      domain: 'Software Engineering',
      roles: [
        'Software Developer', 'Frontend Developer', 'Backend Developer', 
        'Full-Stack Developer', 'Mobile App Developer', 'Game Developer',
        'Cloud Engineer', 'DevOps Engineer', 'Cybersecurity Analyst',
        'Network Engineer', 'Database Administrator'
      ]
    },
    {
      domain: 'Data & AI',
      roles: [
        'Machine Learning Engineer', 'Data Scientist', 'Data Analyst', 
        'AI Engineer'
      ]
    },
    {
      domain: 'Design & Product',
      roles: [
        'UI Designer', 'UX Designer', 'Product Designer', 'Product Manager'
      ]
    },
    {
      domain: 'Business & Management',
      roles: [
        'Business Analyst', 'Financial Analyst', 'Operations Manager', 
        'Supply Chain Manager', 'Digital Marketing Specialist', 'SEO Specialist',
        'Content Marketing Manager', 'Sales Manager', 'HR Manager',
        'Customer Success Manager', 'Project Manager'
      ]
    }
  ];

  const ROADMAPS = {
    'Software Developer': [
      { step: 1, title: 'Master Programming Basics', desc: 'Learn C++/Java/Python deeply.' },
      { step: 2, title: 'Data Structures & Algorithms', desc: 'Crack the interview basics.' },
      { step: 3, title: 'Project Development', desc: 'Build 2 full-stack applications.' },
      { step: 4, title: 'CS Fundamentals', desc: 'OS, DBMS, Computer Networks.' }
    ],
    'Frontend Developer': [
      { step: 1, title: 'HTML/CSS/JS Mastery', desc: 'Advanced Layouts & ES6+.' },
      { step: 2, title: 'Modern React', desc: 'Hooks, Context, and State Management.' },
      { step: 3, title: 'UI/UX Principles', desc: 'Accessibility and Responsive Design.' },
      { step: 4, title: 'Frontend Tooling', desc: 'Vite, Webpack, Testing with RTL.' }
    ],
    'Backend Developer': [
      { step: 1, title: 'Server-Side Language', desc: 'Node.js, Go, or Java Spring.' },
      { step: 2, title: 'Database Design', desc: 'SQL (PostgreSQL) vs NoSQL (MongoDB).' },
      { step: 3, title: 'System Design', desc: 'Scalability, Caching, Load Balancing.' },
      { step: 4, title: 'Infrastructure', desc: 'Docker, K8s, and Cloud Deployment.' }
    ],
    'Full-Stack Developer': [
      { step: 1, title: 'Frontend Core', desc: 'React.js and Tailwind CSS.' },
      { step: 2, title: 'Backend Core', desc: 'Node.js, Express, and REST APIs.' },
      { step: 3, title: 'Database & Auth', desc: 'MongoDB and JWT Authentication.' },
      { step: 4, title: 'Deployment', desc: 'Full Stack CI/CD on Vercel/AWS.' }
    ],
    'Data Scientist': [
      { step: 1, title: 'Math & Stats', desc: 'Linear Algebra, Probability, Statistics.' },
      { step: 2, title: 'Python for Data', desc: 'Pandas, NumPy, Matplotlib.' },
      { step: 3, title: 'Machine Learning', desc: 'Scikit-Learn, Regression, Clustering.' },
      { step: 4, title: 'Deep Learning', desc: 'TensorFlow, PyTorch, Neural Networks.' }
    ],
    'DevOps Engineer': [
      { step: 1, title: 'Linux & Scripting', desc: 'Bash, Python, Shell Scripting.' },
      { step: 2, title: 'Infrastructure as Code', desc: 'Terraform, Ansible, CloudFormation.' },
      { step: 3, title: 'CI/CD & Containers', desc: 'Jenkins, Docker, Kubernetes.' },
      { step: 4, title: 'Monitoring', desc: 'Prometheus, Grafana, ELK Stack.' }
    ],
    'Product Manager': [
      { step: 1, title: 'Product Discovery', desc: 'Market Research, User Personas.' },
      { step: 2, title: 'Technical Literacy', desc: 'SDLC, Agile, Scrum Frameworks.' },
      { step: 3, title: 'Data Analytics', desc: 'SQL, Mixpanel, A/B Testing.' },
      { step: 4, title: 'Strategy & Roadmap', desc: 'Prioritization, PRDs, Stakeholders.' }
    ],
    'Cybersecurity Analyst': [
      { step: 1, title: 'Networking Basics', desc: 'TCP/IP, DNS, VPNs, Firewalls.' },
      { step: 2, title: 'Security Ops', desc: 'SIEM, Threat Detection, Incident Response.' },
      { step: 3, title: 'Ethical Hacking', desc: 'Penetration Testing, OWASP Top 10.' },
      { step: 4, title: 'Compliance', desc: 'ISO 27001, GDPR, SOC2 Standards.' }
    ],
    'Cloud Engineer': [
      { step: 1, title: 'Cloud Platforms', desc: 'AWS (Solutions Architect Path).' },
      { step: 2, title: 'Serverless', desc: 'Lambda, S3, DynamoDB, API Gateway.' },
      { step: 3, title: 'Networking', desc: 'VPC, Subnets, IAM, Security Groups.' },
      { step: 4, title: 'Automation', desc: 'CloudFormation, Terraform, CDK.' }
    ]
  };

  const getActiveRoadmap = () => {
    if (ROADMAPS[selectedRole]) return ROADMAPS[selectedRole];
    
    // Smart matching for missing roles
    const roleLower = selectedRole.toLowerCase();
    if (roleLower.includes('data') || roleLower.includes('scientist')) return ROADMAPS['Data Scientist'];
    if (roleLower.includes('cloud') || roleLower.includes('aws') || roleLower.includes('azure')) return ROADMAPS['Cloud Engineer'];
    if (roleLower.includes('devops') || roleLower.includes('infra')) return ROADMAPS['DevOps Engineer'];
    if (roleLower.includes('product') || roleLower.includes('manager')) return ROADMAPS['Product Manager'];
    if (roleLower.includes('security') || roleLower.includes('cyber')) return ROADMAPS['Cybersecurity Analyst'];
    if (roleLower.includes('full') || roleLower.includes('stack')) return ROADMAPS['Full-Stack Developer'];
    
    return ROADMAPS['Software Developer']; // Ultimate fallback
  };

  const activeRoadmap = getActiveRoadmap();

  const analyzeResumeWithAI = async (text) => {
    try {
      const prompt = `Analyze this resume for the role of ${selectedRole}.
      Resume: ${text.substring(0, 3000)}
      
      Return JSON:
      {
        "score": 85,
        "level": "Mid-Level",
        "questions": ["Question 1", "Question 2", "Question 3"]
      }`;

      const response = await chatWithOllama([{ role: 'user', content: prompt }], 'llama3');
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('AI failed to provide structured data.');
      return JSON.parse(jsonMatch[0]);
    } catch (err) {
      throw err;
    }
  };

  const [activeTab, setActiveTab] = useState('overview');
  const [saveStatus, setSaveStatus] = useState('');
  const contentRef = useRef(null);

  const exportToPDF = async () => {
    const { default: jsPDF } = await import('jspdf');
    const { default: html2canvas } = await import('html2canvas');
    
    const element = contentRef.current;
    if (!element) return;

    const canvas = await html2canvas(element, { backgroundColor: '#08080a', scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`PrepAI_${selectedRole}_Analysis.pdf`);
  };

  const handleSaveToDB = async (results) => {
    const profile = JSON.parse(localStorage.getItem('profile') || '{}');
    const userId = profile.result?._id;
    if (!userId) return;

    try {
      setSaveStatus('Saving...');
      await fetch('http://localhost:5000/api/analysis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          role: selectedRole,
          score: results.score,
          level: results.level,
          skills: results.skills || [],
          questions: results.questions || [],
          recommendations: results.recommendations || []
        })
      });
      setSaveStatus('Saved to profile');
    } catch (err) {
      setSaveStatus('Save failed');
    }
  };

  const onDrop = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;
    
    setResume(file);
    setAnalyzing(true);
    setAnalysisResults(null);
    setError(null);
    setSaveStatus('');
    
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("Analysis is taking a bit longer than expected. Please ensure Ollama is active and 'llama3' is loaded.")), 60000)
    );

    try {
      const text = await extractTextFromPdf(file);
      const results = await Promise.race([analyzeResumeWithAI(text), timeoutPromise]);
      setAnalysisResults(results);
      
      // Persist for Mock Interview
      localStorage.setItem('tuf-resume-text', text);
      localStorage.setItem('tuf-analysis-results', JSON.stringify(results));
      localStorage.setItem('tuf-prep-role', selectedRole);

      // Save to database
      handleSaveToDB(results);
    } catch (err) {
      setError(err.message);
      setResume(null);
    } finally {
      setAnalyzing(false);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    multiple: false
  });

  return (
    <div className="dashboard-container container">
      <header className="dashboard-header">
        <div className="welcome-meta">
          <span className="welcome-badge">PREMIUM LEARNER</span>
          <h1>Welcome back, <span className="gradient-text-yellow">{user ? user.firstName : 'User'}</span></h1>
          <p>Targeting: <b>{selectedRole}</b></p>
        </div>
        <div className="header-stats">
          {saveStatus && <span className="save-status-badge glass">{saveStatus}</span>}
          <div className="h-stat glass">
            <Trophy size={18} color="#facd13" />
            <div className="hs-info">
              <span>Current Score</span>
              <strong>{analysisResults ? (analysisResults.score || 0) : '0'}</strong>
            </div>
          </div>
          <div className="h-stat glass">
            <TrendingUp size={18} color="#00ff88" />
            <div className="hs-info">
              <span>Weekly Growth</span>
              <strong>+12%</strong>
            </div>
          </div>
        </div>
      </header>

      <section className="roles-hub-section">
        <div className="section-title">
          <h2>Career <span className="gradient-text-yellow">Pathways</span></h2>
        </div>
        <div className="roles-scroll-container">
          {JOB_ROLES.map((domain, i) => (
            <div key={i} className="domain-group">
              <h4>{domain.domain}</h4>
              <div className="role-chips">
                {domain.roles.map(role => (
                  <button key={role} className={`role-chip ${selectedRole === role ? 'active' : ''}`} onClick={() => setSelectedRole(role)}>
                    {role}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Dynamic Roadmap Section */}
      <section className="dynamic-roadmap-section glass">
        <div className="section-header">
          <div className="title-area">
            <Target size={20} color="#facd13" />
            <h3>{selectedRole} <span className="gradient-text-yellow">Mastery Roadmap</span></h3>
          </div>
          <span className="roadmap-badge">{activeRoadmap.length} MILESTONES</span>
        </div>
        <div className="roadmap-grid">
          {activeRoadmap.map((step, i) => (
            <div key={i} className="roadmap-step glass">
              <div className="step-num">{step.step}</div>
              <div className="step-content">
                <h4>{step.title}</h4>
                <p>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="dashboard-main-grid">
        <section className="resume-prep-hub glass">
          <div className="hub-header">
            <div className="hh-left">
              <BrainCircuit size={24} color="#facd13" />
              <div className="hh-text">
                <h3>Resume Intelligence</h3>
                <p>Personalized prep kit based on your CV.</p>
              </div>
            </div>
            {analysisResults && <button className="refresh-btn" onClick={() => setAnalysisResults(null)}><RefreshCcw size={14} /> Reset</button>}
          </div>

          {!analysisResults && !analyzing && (
            <div {...getRootProps()} className={`dropzone-area ${isDragActive ? 'active' : ''}`}>
              <input {...getInputProps()} />
              <div className="drop-content">
                <Upload size={32} color="#facd13" />
                <h4>Analyze Resume</h4>
                <p>Drop PDF to scan skills & projects</p>
              </div>
            </div>
          )}

          {analyzing && (
            <div className="analyzing-state">
              <div className="loader-ring"></div>
              <p>Scanning profile with Llama3...</p>
            </div>
          )}

          {analysisResults && (
            <motion.div className="analysis-results-container" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="analysis-tabs">
                <button className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>Overview</button>
                <button className={`tab-btn ${activeTab === 'prepkit' ? 'active' : ''}`} onClick={() => setActiveTab('prepkit')}>AI Prep Kit</button>
              </div>

              <div ref={contentRef} className="tab-content-area glass">
                <AnimatePresence mode="wait">
                  {activeTab === 'overview' ? (
                    <motion.div key="overview" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="tab-pane">
                      <div className="minimal-stats">
                        <div className="m-stat">
                          <span className="label">ATS MATCH</span>
                          <strong className="value yellow">{analysisResults?.score || 0}%</strong>
                        </div>
                        <div className="m-stat">
                          <span className="label">LEVEL</span>
                          <strong className="value yellow">{analysisResults?.level || 'N/A'}</strong>
                        </div>
                      </div>
                      <div className="skill-tags">
                        {analysisResults?.skills?.map(s => <span key={s} className="tag">{s}</span>)}
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="prepkit" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="tab-pane">
                      <div className="minimal-q-list">
                        {analysisResults?.questions?.map((q, i) => (
                          <div key={i} className="minimal-q-item glass">
                            <p>{q}</p>
                            <button onClick={() => navigate('/mock-interview')}>Start</button>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </section>

        <aside className="sidebar-activity glass">
          <div className="achievements-section">
            <h4>Achievements</h4>
            <div className="achievement-grid">
              {[
                { icon: <Award size={18} color="#facd13" />, title: `${analysisResults?.score || 85}% ATS Match`, desc: 'Profile Optimization' },
                { icon: <Zap size={18} color="#3a86ff" />, title: 'Tech Prodigy', desc: `${analysisResults?.skills?.[0] || 'Core'} Expert` },
                { icon: <Shield size={18} color="#00ff88" />, title: 'Verified', desc: 'Resume Indexed' }
              ].map((ach, i) => (
                <div key={i} className="achievement-card glass">
                  <div className="ach-icon">{ach.icon}</div>
                  <div className="ach-meta">
                    <strong>{ach.title}</strong>
                    <span>{ach.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="educator-board glass">
            <div className="eb-header">
              <Users size={16} color="#facd13" />
              <h4>Mentor's Endorsement</h4>
            </div>
            <div className="eb-content">
              <div className="educator-avatar">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="Educator" />
                <div className="verified-check">✓</div>
              </div>
              <div className="eb-text">
                <p>"User shows exceptional grit in <b>{analysisResults?.skills?.[0] || 'Software Engineering'}</b>. Recommended for <b>{selectedRole}</b> roles."</p>
                <span className="eb-author">— Senior Technical Educator</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;
