import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>🏠 Poverty Prediction System</h1>
      <p>AI-powered poverty level assessment for Sri Lankan households</p>
      <button className="btn btn-primary" onClick={() => navigate('/predict')}>
        Start Prediction
      </button>
    </div>
  );
}

export default Home;
