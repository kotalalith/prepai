import React from 'react';
import { 
  LineChart, Line, AreaChart, Area, XAxis, YAxis, 
  CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, 
  PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar 
} from 'recharts';
import { TrendingUp, Award, Target, Activity } from 'lucide-react';
import './Analytics.css';

const Analytics = () => {
  const analysisResults = JSON.parse(localStorage.getItem('tuf-analysis-results') || '{}');
  const lastScore = analysisResults.score || 0;

  const lineData = [
    { name: 'Mon', score: 65 },
    { name: 'Tue', score: 72 },
    { name: 'Wed', score: 68 },
    { name: 'Thu', score: 85 },
    { name: 'Fri', score: 82 },
    { name: 'Sat', score: 90 },
    { name: 'Sun', score: lastScore || 88 },
  ];

  const radarData = [
    { subject: analysisResults.skills?.[0] || 'React', A: lastScore, B: 110, fullMark: 150 },
    { subject: analysisResults.skills?.[1] || 'DSA', A: 98, B: 130, fullMark: 150 },
    { subject: 'System Design', A: 86, B: 130, fullMark: 150 },
    { subject: 'Communication', A: 99, B: 100, fullMark: 150 },
    { subject: 'Problem Solving', A: 85, B: 90, fullMark: 150 },
    { subject: 'Leadership', A: 65, B: 85, fullMark: 150 },
  ];

  return (
    <div className="analytics-page container">
      <header className="analytics-header">
        <h1>Performance <span className="gradient-text">Insights</span></h1>
        <p>A data-driven view of your preparation journey.</p>
      </header>

      <div className="analytics-grid">
        <section className="chart-card glass main-chart">
          <div className="card-header">
            <h3>Progress Over Time</h3>
            <div className="chart-legend">
              <span className="dot primary"></span> Interview Score
            </div>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={lineData}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--surface)', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--primary)' }}
                />
                <Area type="monotone" dataKey="score" stroke="var(--primary)" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="chart-card glass radar-chart">
          <div className="card-header">
            <h3>Skill Distribution</h3>
          </div>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="subject" stroke="var(--text-secondary)" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} stroke="transparent" />
                <Radar name="Kedar" dataKey="A" stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <div className="insight-cards">
          <div className="insight-card glass">
            <div className="insight-icon"><TrendingUp color="var(--success)" /></div>
            <div className="insight-info">
              <h4>+15% Improve</h4>
              <p>In System Design answers this week.</p>
            </div>
          </div>
          <div className="insight-card glass">
            <div className="insight-icon"><Award color="var(--warning)" /></div>
            <div className="insight-info">
              <h4>Top Contender</h4>
              <p>Your React skills are in the top 2% of users.</p>
            </div>
          </div>
          <div className="insight-card glass">
            <div className="insight-icon"><Target color="var(--primary)" /></div>
            <div className="insight-info">
              <h4>Next Goal</h4>
              <p>Complete 3 DP challenges to reach Level 5.</p>
            </div>
          </div>
        </div>
      </div>

      {/* NEW: Senior Mentor's Diagnosis Section */}
      <section className="diagnosis-report glass">
        <div className="report-header">
          <Activity size={24} color="#facd13" />
          <h2>Senior Mentor's <span className="gradient-text">Diagnosis</span></h2>
        </div>
        
        <div className="report-content">
          <div className="diagnosis-item">
            <div className="diag-head">
              <span className="diag-tag strength">STRENGTH</span>
              <h3>Technical Articulation</h3>
            </div>
            <p>Your ability to explain complex React patterns like Hooks and Fiber architecture is excellent. You use precise terminology that senior engineers appreciate.</p>
          </div>

          <div className="diagnosis-item">
            <div className="diag-head">
              <span className="diag-tag weakness">CRITICAL GAP</span>
              <h3>System Design Depth</h3>
            </div>
            <p>While you understand the basics, you struggle with explaining 'Why' certain databases are chosen over others during high-load scenarios. Focus on CAP theorem and Sharding.</p>
          </div>

          <div className="diagnosis-item">
            <div className="diag-head">
              <span className="diag-tag roadmap">ACTION PLAN</span>
              <h3>Roadmap to Seniority</h3>
            </div>
            <ul className="action-list">
              <li>Master Distributed Systems caching strategies (Redis/Memcached).</li>
              <li>Practice behavioral questions using the STAR+ method (adding a 'Lesson Learned' phase).</li>
              <li>Improve response speed by reducing initial silence during problem analysis.</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Analytics;
