import sys
import json
import pickle
import pandas as pd
import os

# Load models from same directory
base_path = os.path.dirname(__file__)
with open(os.path.join(base_path, 'rf_model.pkl'), 'rb') as f:
    model = pickle.load(f)
with open(os.path.join(base_path, 'scaler.pkl'), 'rb') as f:
    scaler = pickle.load(f)
with open(os.path.join(base_path, 'label_encoders.pkl'), 'rb') as f:
    label_encoders = pickle.load(f)
with open(os.path.join(base_path, 'label_encoder_target.pkl'), 'rb') as f:
    label_encoder_target = pickle.load(f)

# Get input data
data = json.loads(sys.argv[1])

# Create DataFrame
df = pd.DataFrame([{
    'Age': int(data['age']),
    'Gender': data['gender'],
    'Education': data['education'],
    'Household_Size': int(data['householdSize']),
    'Monthly_Income': int(data['monthlyIncome']),
    'Employment_Status': data['employmentStatus'],
    'District': data['district'],
    'Housing_Type': data['housingType'],
    'Access_to_Water': data['accessToWater'],
    'Access_to_Electricity': data['accessToElectricity'],
    'Health_Insurance': data['healthInsurance']
}])

# Encode and predict
for col in label_encoders:
    df[col] = label_encoders[col].transform(df[col])

scaled = scaler.transform(df)
pred = model.predict(scaled)
result = label_encoder_target.inverse_transform(pred)[0]

print(json.dumps({'prediction': result}))
