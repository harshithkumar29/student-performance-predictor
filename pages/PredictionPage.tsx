
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { StudentPredictionInput } from '../types';
import { getPrediction } from '../services/predictionService';
import Card from '../components/Card';
import Button from '../components/Button';
import SliderInput from '../components/SliderInput';

const PredictionPage: React.FC = () => {
  const [formData, setFormData] = useState<StudentPredictionInput>({
    studyHours: 5,
    attendance: 80,
    pastGrade: 75,
    sleepHours: 7,
    stressLevel: 3,
    participation: 'yes',
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: Number(value) }));
  };
  
  const handleParticipationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, participation: e.target.value as 'yes' | 'no' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await getPrediction(formData);
      navigate('/results', { state: { result, input: formData } });
    } catch (error) {
      console.error("Prediction failed", error);
      alert("There was an error getting your prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <h2 className="text-3xl font-bold text-center text-academic-blue-dark mb-8">Performance Prediction Form</h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <SliderInput label="Weekly Study Hours" id="studyHours" name="studyHours" min={0} max={40} step={1} value={formData.studyHours} onChange={handleChange} />
          <SliderInput label="Attendance" id="attendance" name="attendance" min={0} max={100} step={1} value={formData.attendance} unit="%" onChange={handleChange} />
          <SliderInput label="Previous Grade" id="pastGrade" name="pastGrade" min={0} max={100} step={1} value={formData.pastGrade} unit="%" onChange={handleChange} />
          <SliderInput label="Daily Sleep Hours" id="sleepHours" name="sleepHours" min={0} max={12} step={0.5} value={formData.sleepHours} onChange={handleChange} />
          <SliderInput label="Stress Level" id="stressLevel" name="stressLevel" min={1} max={5} step={1} value={formData.stressLevel} onChange={handleChange} />
          
          <div>
            <label className="block text-gray-700 text-sm font-bold mb-2">Class Participation</label>
            <div className="flex items-center space-x-4">
              <label className="flex items-center">
                <input type="radio" name="participation" value="yes" checked={formData.participation === 'yes'} onChange={handleParticipationChange} className="form-radio text-academic-blue focus:ring-academic-blue" />
                <span className="ml-2">Yes</span>
              </label>
              <label className="flex items-center">
                <input type="radio" name="participation" value="no" checked={formData.participation === 'no'} onChange={handleParticipationChange} className="form-radio text-academic-blue focus:ring-academic-blue" />
                <span className="ml-2">No</span>
              </label>
            </div>
          </div>

          <Button type="submit" disabled={loading}>
            {loading ? 'Predicting...' : 'Get Prediction'}
          </Button>
        </form>
      </Card>
    </div>
  );
};

export default PredictionPage;
