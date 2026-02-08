const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { spawn } = require('child_process');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/poverty-prediction', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected')).catch(err => console.log(err));

// Prediction Schema
const predictionSchema = new mongoose.Schema({
  age: Number,
  gender: String,
  education: String,
  householdSize: Number,
  monthlyIncome: Number,
  employmentStatus: String,
  district: String,
  housingType: String,
  accessToWater: String,
  accessToElectricity: String,
  healthInsurance: String,
  prediction: String,
  createdAt: { type: Date, default: Date.now }
});

const Prediction = mongoose.model('Prediction', predictionSchema);

function getRecommendations(prediction, data) {
  const recommendations = [];
  
  if (prediction === 'Poor' || prediction === 'Vulnerable') {
    if (data.monthlyIncome < 50000) {
      recommendations.push({
        text: 'Seek vocational training or skill development programs to increase income',
        contact: 'National Vocational Training Institute - Tel: 011-2691757 | Email: info@nvti.gov.lk'
      });
    }
    if (data.education === 'No_Education' || data.education === 'Primary') {
      recommendations.push({
        text: 'Enroll in adult education or literacy programs',
        contact: 'Department of Non-Formal Education - Tel: 011-2784531 | Email: nfe@education.gov.lk'
      });
    }
    if (data.employmentStatus === 'Unemployed') {
      recommendations.push({
        text: 'Register with employment agencies and job placement services',
        contact: 'Department of Labour - Tel: 011-2368681 | Email: labour@labour.gov.lk'
      });
    }
    if (data.accessToWater === 'No') {
      recommendations.push({
        text: 'Contact local authorities for water supply assistance programs',
        contact: 'National Water Supply & Drainage Board - Hotline: 1939 | Email: info@waterboard.lk'
      });
    }
    if (data.accessToElectricity === 'No') {
      recommendations.push({
        text: 'Apply for government electricity subsidy schemes',
        contact: 'Ceylon Electricity Board - Hotline: 1987 | Email: ceb@ceb.lk'
      });
    }
    if (data.healthInsurance === 'No') {
      recommendations.push({
        text: 'Enroll in national health insurance programs',
        contact: 'Ministry of Health - Tel: 011-2694327 | Email: info@health.gov.lk'
      });
    }
    if (data.housingType === 'Temporary') {
      recommendations.push({
        text: 'Explore government housing schemes and subsidies',
        contact: 'National Housing Development Authority - Tel: 011-2691461 | Email: info@nhda.gov.lk'
      });
    }
  }
  
  if (prediction === 'Non_Poor') {
    recommendations.push({
      text: 'Maintain financial stability through savings and investments',
      contact: 'Central Bank of Sri Lanka - Tel: 011-2477000 | Website: www.cbsl.gov.lk'
    });
    if (data.healthInsurance === 'No') {
      recommendations.push({
        text: 'Consider getting health insurance for future security',
        contact: 'Insurance Board of Sri Lanka - Tel: 011-2325939 | Email: info@ibsl.gov.lk'
      });
    }
  }
  
  return recommendations;
}

// Prediction endpoint
app.post('/api/predict', async (req, res) => {
  try {
    const data = req.body;
    
    // Call Python ML model
    const python = spawn('python', [
      path.join(__dirname, 'predict.py'),
      JSON.stringify(data)
    ]);

    let result = '';
    python.stdout.on('data', (data) => { result += data.toString(); });
    
    python.on('close', async (code) => {
      if (code === 0) {
        const prediction = JSON.parse(result).prediction;
        const recommendations = getRecommendations(prediction, data);
        
        // Save to MongoDB
        await Prediction.create({
          age: data.age,
          gender: data.gender,
          education: data.education,
          householdSize: data.householdSize,
          monthlyIncome: data.monthlyIncome,
          employmentStatus: data.employmentStatus,
          district: data.district,
          housingType: data.housingType,
          accessToWater: data.accessToWater,
          accessToElectricity: data.accessToElectricity,
          healthInsurance: data.healthInsurance,
          prediction
        });
        
        res.json({ prediction, recommendations });
      } else {
        res.status(500).json({ error: 'Prediction failed' });
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get all predictions
app.get('/api/predictions', async (req, res) => {
  const predictions = await Prediction.find().sort({ createdAt: -1 }).limit(10);
  res.json(predictions);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
