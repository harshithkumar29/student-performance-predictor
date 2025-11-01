
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Card from '../components/Card';
import Button from '../components/Button';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-academic-blue-dark mb-4">Welcome, {user?.username}!</h1>
      <p className="text-lg text-gray-600 mb-8">This is your student performance dashboard. Get started by predicting your academic performance.</p>
      
      <Card className="text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Ready to see your potential?</h2>
        <p className="text-gray-600 mb-6">Enter your current academic and lifestyle factors to get a prediction of your upcoming performance.</p>
        <div className="max-w-xs mx-auto">
          <Button onClick={() => navigate('/predict')}>
            Predict My Performance
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default DashboardPage;
