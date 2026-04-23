import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, Clock, Trophy, Mic, MicOff, Send, 
  Brain, Zap, Sparkles, Info, Target, UserCircle, ListTree
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { chatWithOllama } from '../services/ollamaService';
import './MockInterview.css';

const MockInterview = () => {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [timer, setTimer] = useState(1800); // 30 minutes
  const [stats, setStats] = useState({ accuracy: 85, speed: 70, confidence: 90 });
  const [currentTip, setCurrentTip] = useState("Use the STAR method (Situation, Task, Action, Result) for behavioral questions.");
  const [difficulty, setDifficulty] = useState('Mid-Level');
  const [interviewPhase, setInterviewPhase] = useState('Introduction'); // Introduction, Technical, Behavioral, Closing
  const [isInterviewEnded, setIsInterviewEnded] = useState(false);
  const scrollRef = useRef(null);

  // Load resume context
  const resumeText = localStorage.getItem('tuf-resume-text') || '';
  const analysisResults = JSON.parse(localStorage.getItem('tuf-analysis-results') || '{}');
  const targetRole = localStorage.getItem('tuf-prep-role') || 'Software Developer';

  useEffect(() => {
    // Initial AI Greeting
    const greet = async () => {
      setIsLoading(true);
      const prompt = `You are a senior technical interviewer at a top tech company. 
      Analyze this resume and start a technical interview for the role of ${targetRole} at ${difficulty} level.
      Resume Context: ${resumeText.substring(0, 2000)}
      Phase: ${interviewPhase}
      Start by welcoming the candidate and asking a specific technical question based on their resume.
      Be professional, direct, and senior-level.`;

      try {
        const response = await chatWithOllama([{ role: 'user', content: prompt }], 'llama3');
        setMessages([{ role: 'ai', content: response }]);
      } catch (err) {
        setMessages([{ role: 'ai', content: `Hello! I'm your AI interviewer. I've reviewed your profile for the ${targetRole} role. Let's start with your expertise in ${analysisResults.skills?.[0] || "Software Engineering"}. Can you walk me through a complex project you worked on?` }]);
      } finally {
        setIsLoading(false);
      }
    };
    greet();
  }, [difficulty]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSpeech = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => setIsRecording(true);
    recognition.onend = () => setIsRecording(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    if (isRecording) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg = { role: 'user', content: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Update Phase logic
    if (messages.length > 4 && interviewPhase === 'Introduction') setInterviewPhase('Technical');
    if (messages.length > 10 && interviewPhase === 'Technical') setInterviewPhase('Behavioral');
    if (messages.length > 15 && interviewPhase === 'Behavioral') setInterviewPhase('Closing');

    try {
      const history = messages.concat(userMsg).map(m => ({
        role: m.role === 'ai' ? 'assistant' : 'user',
        content: m.content
      }));

      const prompt = `Continue the technical interview at ${difficulty} level. 
      Phase: ${interviewPhase}
      Provide critical feedback if the answer is weak, and ask the next follow-up question.
      User Answer: ${input}
      Role: ${targetRole}`;

      const response = await chatWithOllama([
        { role: 'system', content: prompt },
        ...history
      ], 'llama3');

      setMessages(prev => [...prev, { role: 'ai', content: response }]);
      
      // Update dynamic stats (simulation)
      setStats({
        accuracy: Math.min(100, stats.accuracy + (Math.random() * 5)),
        speed: Math.max(50, stats.speed - (Math.random() * 2)),
        confidence: Math.min(100, stats.confidence + (Math.random() * 3))
      });

      // Update tips
      if (input.length < 50) setCurrentTip("Try providing more detailed examples using specific technologies mentioned in your resume.");
      else setCurrentTip("Excellent detail. Now ensure you explain the 'Why' behind your architectural choices.");

    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "I'm having trouble connecting to my brain. Let's try again. Can you elaborate on that last point?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const endInterview = () => {
    setIsInterviewEnded(true);
    // Persist stats for analytics
    localStorage.setItem('last-interview-stats', JSON.stringify({
      ...stats,
      role: targetRole,
      date: new Date().toISOString(),
      score: 1600 + (stats.accuracy * 10)
    }));
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="interview-container">
      <AnimatePresence>
        {isInterviewEnded && (
          <motion.div 
            className="evaluation-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div className="evaluation-modal glass" initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
              <Trophy size={60} color="#facd13" />
              <h2>Interview Assessment</h2>
              <div className="eval-grid">
                <div className="eval-item">
                  <span>Accuracy</span>
                  <strong>{Math.round(stats.accuracy)}%</strong>
                </div>
                <div className="eval-item">
                  <span>Confidence</span>
                  <strong>{Math.round(stats.confidence)}%</strong>
                </div>
                <div className="eval-item">
                  <span>Final Score</span>
                  <strong className="yellow">{1600 + Math.round(stats.accuracy * 10)}</strong>
                </div>
              </div>
              <p>Excellent performance! Your articulation in the {interviewPhase} phase was highly competitive.</p>
              <button className="finish-btn" onClick={() => navigate('/analytics')}>View Detailed Analysis</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="interview-navbar">
        <div className="nav-left">
          <button className="back-btn" onClick={() => navigate('/dashboard')}>
            <ChevronLeft size={18} /> Back to Hub
          </button>
          <div className="interview-title">
            <h2>{targetRole} <span className="phase-badge">{interviewPhase}</span></h2>
          </div>
        </div>
        <div className="nav-right">
          <div className="difficulty-picker glass">
            {['Junior', 'Mid-Level', 'Senior'].map(lvl => (
              <button 
                key={lvl} 
                className={difficulty === lvl ? 'active' : ''} 
                onClick={() => setDifficulty(lvl)}
              >
                {lvl}
              </button>
            ))}
          </div>
          <div className="timer-box">
            <Clock size={18} />
            <span>{formatTime(timer)}</span>
          </div>
          <button className="submit-exam-btn" onClick={endInterview}>
            END INTERVIEW
          </button>
        </div>
      </nav>

      <main className="interview-main">
        <aside className="problem-panel">
          <div className="panel-card glass highlight-border">
            <h3><Brain size={18} /> AI Context Engine</h3>
            <p>Phase: <b>{interviewPhase}</b></p>
            <p>Current target: <b>{difficulty}</b> standards.</p>
          </div>

          {/* NEW: Related Questions Sidebar */}
          <div className="panel-card glass q-blueprint">
            <h3><ListTree size={18} /> Interview Blueprint</h3>
            <p className="sub">Commonly asked for {difficulty}:</p>
            <div className="blueprint-list">
              {(difficulty === 'Junior' ? [
                "Explain the Virtual DOM in React.",
                "Difference between var, let, and const.",
                "How does CSS Flexbox work?"
              ] : difficulty === 'Mid-Level' ? [
                "Explain React Fiber architecture.",
                "How would you optimize a slow API?",
                "Difference between SQL and NoSQL in scale."
              ] : [
                "Design a highly scalable URL shortener.",
                "How to handle microservices failure?",
                "Strategy for zero-downtime deployment."
              ]).map((q, i) => (
                <div key={i} className="blueprint-item">
                  <span className="dot"></span>
                  <p>{q}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="panel-card glass">
            <h3><Info size={18} /> Experience Tags</h3>
            <div className="tag-list">
              {analysisResults.skills?.slice(0, 5).map(skill => (
                <span key={skill} className="tag">#{skill}</span>
              ))}
            </div>
          </div>
          
          <div className="feedback-bubble glass">
            <Zap className="bubble-icon" size={24} fill="#facd13" />
            <div className="bubble-content">
              <p><b>Live AI Suggestion:</b> {currentTip}</p>
            </div>
          </div>
        </aside>

        <section className="chat-panel glass">
          <div className="chat-scroller" ref={scrollRef}>
            {messages.map((msg, i) => (
              <motion.div 
                key={i} 
                className={`msg ${msg.role}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="interviewer-avatar">
                  {msg.role === 'ai' ? <Brain size={20} color="#facd13" /> : <UserCircle size={20} color="#3a86ff" />}
                </div>
                <div className="msg-text glass">
                  {msg.content}
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="msg ai">
                <div className="interviewer-avatar">
                  <Brain size={20} color="#facd13" />
                </div>
                <div className="msg-text glass">
                  <div className="typing-loader"><span></span><span></span><span></span></div>
                </div>
              </div>
            )}
          </div>

          <form className="chat-input-wrapper" onSubmit={handleSend}>
            <div className="input-container glass">
              <button 
                type="button"
                className={`action-btn mic-btn ${isRecording ? 'active' : ''}`}
                onClick={handleSpeech}
              >
                {isRecording ? <MicOff size={20} /> : <Mic size={20} />}
              </button>
              <input 
                type="text" 
                placeholder="Describe your approach..." 
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button type="submit" className="action-btn send-btn" disabled={isLoading || !input.trim()}>
                <Send size={18} />
              </button>
            </div>
          </form>
        </section>

        <aside className="stats-panel">
          <div className="stats-card glass">
            <h4>Real-time Metrics</h4>
            
            <div className="stat-metric">
              <div className="stat-label">
                <span>Technical Depth</span>
                <span>{Math.round(stats.accuracy)}%</span>
              </div>
              <div className="stat-bar-bg">
                <div className="stat-bar-fill" style={{ width: `${stats.accuracy}%` }}></div>
              </div>
            </div>

            <div className="stat-metric">
              <div className="stat-label">
                <span>Response Speed</span>
                <span>{Math.round(stats.speed)}%</span>
              </div>
              <div className="stat-bar-bg">
                <div className="stat-bar-fill blue" style={{ width: `${stats.speed}%` }}></div>
              </div>
            </div>

            <div className="stat-metric">
              <div className="stat-label">
                <span>Soft Skills</span>
                <span>{Math.round(stats.confidence)}%</span>
              </div>
              <div className="stat-bar-bg">
                <div className="stat-bar-fill green" style={{ width: `${stats.confidence}%` }}></div>
              </div>
            </div>
          </div>

          <div className="stats-card glass mood-card">
            <h4>Interviewer Sentiment</h4>
            <div className="mood-display">
              <div className="mood-avatar">
                <Sparkles size={20} color="#000" />
              </div>
              <div className="mood-meta">
                <p className="mood-status">Impressed</p>
                <p className="mood-desc">Quality of projects is high.</p>
              </div>
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
};

export default MockInterview;