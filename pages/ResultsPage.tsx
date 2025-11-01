
import React from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { PredictionResult, StudentPredictionInput } from '../types';
import Card from '../components/Card';
import Button from '../components/Button';

const ResultsPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as { result: PredictionResult; input: StudentPredictionInput } | null;

  if (!state) {
    return <Navigate to="/predict" />;
  }

  const { result, input } = state;
  const data = [
    { name: 'High', probability: Math.round(result.probabilities.High * 100), fill: '#48BB78' },
    { name: 'Medium', probability: Math.round(result.probabilities.Medium * 100), fill: '#F6E05E' },
    { name: 'Low', probability: Math.round(result.probabilities.Low * 100), fill: '#F56565' },
  ];
  
  const getPredictionColor = (prediction: string) => {
    switch (prediction) {
      case 'High': return 'text-green-500';
      case 'Medium': return 'text-yellow-500';
      case 'Low': return 'text-red-500';
      default: return 'text-gray-800';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card>
        <h2 className="text-3xl font-bold text-center text-academic-blue-dark mb-4">Prediction Result</h2>
        <div className="text-center mb-8">
          <p className="text-lg text-gray-600">Based on your input, your predicted performance is:</p>
          <p className={`text-6xl font-extrabold my-4 ${getPredictionColor(result.prediction)}`}>{result.prediction}</p>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-semibold text-gray-700 mb-4 text-center">Probability Distribution</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis unit="%" />
                <Tooltip />
                <Legend />
                <Bar dataKey="probability" name="Probability (%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-academic-gray-light p-4 rounded-lg">
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Summary of Your Inputs</h3>
          <ul className="grid grid-cols-2 md:grid-cols-3 gap-2 text-gray-600">
            <li><strong>Study Hours:</strong> {input.studyHours}h/week</li>
            <li><strong>Attendance:</strong> {input.attendance}%</li>
            <li><strong>Past Grade:</strong> {input.pastGrade}%</li>
            <li><strong>Sleep:</strong> {input.sleepHours}h/day</li>
            <li><strong>Stress:</strong> {input.stressLevel}/5</li>
            <li><strong>Participation:</strong> {input.participation}</li>
          </ul>
        </div>
        
        <div className="mt-8 text-center">
            <Button onClick={() => navigate('/predict')} className="max-w-xs mx-auto">
                Make Another Prediction
            </Button>
        </div>
      </Card>
    </div>
  );
};

export default ResultsPage;
