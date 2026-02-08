import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function PredictionForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    education: 'Primary',
    householdSize: '',
    monthlyIncome: '',
    employmentStatus: 'Employed',
    district: 'Colombo',
    housingType: 'Own',
    accessToWater: 'Yes',
    accessToElectricity: 'Yes',
    healthInsurance: 'No'
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/predict', formData);
      navigate('/results', { 
        state: { 
          prediction: response.data.prediction,
          recommendations: response.data.recommendations || []
        } 
      });
    } catch (error) {
      alert('Error: ' + error.message);
    }
    setLoading(false);
  };

  return (
    <div className="container">
      <div className="prediction-form">
        <h2>Poverty Level Prediction</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Age</label>
              <input type="number" required value={formData.age} 
                onChange={(e) => setFormData({...formData, age: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Gender</label>
              <select value={formData.gender} 
                onChange={(e) => setFormData({...formData, gender: e.target.value})}>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Education</label>
              <select value={formData.education} 
                onChange={(e) => setFormData({...formData, education: e.target.value})}>
                <option>No_Education</option>
                <option>Primary</option>
                <option>Secondary</option>
                <option>Higher</option>
              </select>
            </div>
            <div className="form-group">
              <label>Household Size</label>
              <input type="number" required value={formData.householdSize} 
                onChange={(e) => setFormData({...formData, householdSize: e.target.value})} />
            </div>
          </div>

          <div className="form-group">
            <label>Monthly Income (LKR)</label>
            <input type="number" required value={formData.monthlyIncome} 
              onChange={(e) => setFormData({...formData, monthlyIncome: e.target.value})} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Employment Status</label>
              <select value={formData.employmentStatus} 
                onChange={(e) => setFormData({...formData, employmentStatus: e.target.value})}>
                <option>Employed</option>
                <option>Unemployed</option>
                <option>Self_Employed</option>
              </select>
            </div>
            <div className="form-group">
              <label>District</label>
              <select value={formData.district} 
                onChange={(e) => setFormData({...formData, district: e.target.value})}>
                <option>Colombo</option>
                <option>Gampaha</option>
                <option>Kandy</option>
                <option>Galle</option>
                <option>Jaffna</option>
                <option>Batticaloa</option>
                <option>Kurunegala</option>
                <option>Anuradhapura</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Housing Type</label>
              <select value={formData.housingType} 
                onChange={(e) => setFormData({...formData, housingType: e.target.value})}>
                <option>Own</option>
                <option>Rent</option>
                <option>Temporary</option>
              </select>
            </div>
            <div className="form-group">
              <label>Access to Water</label>
              <select value={formData.accessToWater} 
                onChange={(e) => setFormData({...formData, accessToWater: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Access to Electricity</label>
              <select value={formData.accessToElectricity} 
                onChange={(e) => setFormData({...formData, accessToElectricity: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div className="form-group">
              <label>Health Insurance</label>
              <select value={formData.healthInsurance} 
                onChange={(e) => setFormData({...formData, healthInsurance: e.target.value})}>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
          </div>

          <button type="submit" className="btn btn-submit" disabled={loading}>
            {loading ? 'Predicting...' : 'Predict Poverty Level'}
          </button>
        </form>

        <button className="btn back-btn" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default PredictionForm;
