import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Bookmark, Calendar, Clock } from 'lucide-react';
import './SavedItems.css';

const SavedItems = () => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchSavedItems();
  }, []);

  const fetchSavedItems = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/saved');
      const data = await response.json();
      setItems(data);
    } catch (error) {
      console.error('Error fetching saved items:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const deleteItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      await fetch(`http://localhost:5000/api/saved/${id}`, { method: 'DELETE' });
      setItems(items.filter(item => item._id !== id));
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  return (
    <div className="saved-page container">
      <header className="saved-header">
        <h1>Saved <span className="gradient-text">Items</span></h1>
        <p>Review your saved interviews and analysis results.</p>
      </header>

      {isLoading ? (
        <div className="no-data">Loading your saved data...</div>
      ) : items.length === 0 ? (
        <div className="no-data glass">
          <Bookmark size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
          <p>No saved items yet. Start practicing and save your results!</p>
        </div>
      ) : (
        <div className="saved-grid">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div 
                key={item._id}
                className="saved-card glass"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
              >
                <div className="card-type">{item.type || 'Result'}</div>
                <h3 className="card-name">{item.name}</h3>
                
                <div className="card-date">
                  <Calendar size={14} />
                  <span>{new Date(item.timestamp).toLocaleDateString()}</span>
                  <Clock size={14} style={{ marginLeft: '1rem' }} />
                  <span>{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>

                <button className="delete-btn" onClick={() => deleteItem(item._id)}>
                  <Trash2 size={18} />
                </button>

                <div className="card-content">
                  {/* Additional details could be shown here depending on type */}
                  {item.type === 'Interview' && <p>Mock Interview Session</p>}
                  {item.type === 'Resume' && <p>ATS Score: {item.content?.score}%</p>}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default SavedItems;
