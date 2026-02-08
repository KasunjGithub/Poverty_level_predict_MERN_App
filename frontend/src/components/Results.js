import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { prediction, recommendations } = location.state || {};

  if (!prediction) {
    navigate('/predict');
    return null;
  }

  const getColor = () => {
    if (prediction === 'Poor') return '#dc2626';
    if (prediction === 'Vulnerable') return '#f59e0b';
    return '#16a34a';
  };

  return (
    <div className="container">
      <div className="results-container">
        <h1>Prediction Results</h1>
        <div className="result-card">
          <h2 style={{ color: getColor(), fontSize: '36px' }}>
            Poverty Level: {prediction.replace('_', ' ')}
          </h2>
          
          <div className="recommendations">
            <h3>Recommendations & Contact Information:</h3>
            {recommendations && recommendations.length > 0 ? (
              <div>
                {recommendations.map((rec, idx) => (
                  <div key={idx} className="recommendation-item">
                    <p className="rec-text">{rec.text}</p>
                    <p className="rec-contact">📞 {rec.contact}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p>No specific recommendations at this time.</p>
            )}
          </div>
          
          <button className="btn" onClick={() => navigate('/predict')}>
            New Prediction
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;
