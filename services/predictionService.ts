
import { StudentPredictionInput, PredictionResult, StudentRecord } from '../types';

// Mock function to simulate a Naive Bayes prediction from a backend
export const getPrediction = (input: StudentPredictionInput): Promise<PredictionResult> => {
  return new Promise(resolve => {
    setTimeout(() => {
      // Simple logic to simulate Naive Bayes
      let highProb = 0.2;
      let mediumProb = 0.5;
      let lowProb = 0.3;

      // Adjust probabilities based on inputs
      if (input.studyHours > 15) highProb += 0.2;
      if (input.studyHours < 5) lowProb += 0.2;
      
      if (input.attendance > 90) highProb += 0.2;
      if (input.attendance < 70) lowProb += 0.2;
      
      if (input.pastGrade > 85) highProb += 0.3;
      if (input.pastGrade < 60) lowProb += 0.3;

      if (input.sleepHours < 6) mediumProb += 0.1; lowProb += 0.1;
      if (input.stressLevel > 4) lowProb += 0.2;
      if (input.participation === 'yes') highProb += 0.1;

      // Normalize probabilities
      const total = highProb + mediumProb + lowProb;
      const probabilities = {
        High: highProb / total,
        Medium: mediumProb / total,
        Low: lowProb / total,
      };

      let prediction: 'High' | 'Medium' | 'Low' = 'Medium';
      if (probabilities.High > probabilities.Medium && probabilities.High > probabilities.Low) {
        prediction = 'High';
      } else if (probabilities.Low > probabilities.Medium && probabilities.Low > probabilities.High) {
        prediction = 'Low';
      }

      resolve({ prediction, probabilities });
    }, 1500); // Simulate network delay
  });
};

// Mock data for the admin dashboard
export const mockStudentRecords: StudentRecord[] = [
    {
        id: '1', studentName: 'Alice Johnson', studyHours: 20, attendance: 95, pastGrade: 88, sleepHours: 8, stressLevel: 2, participation: 'yes',
        predictionResult: { prediction: 'High', probabilities: { High: 0.8, Medium: 0.15, Low: 0.05 } },
        timestamp: '2023-10-26T10:00:00Z',
    },
    {
        id: '2', studentName: 'Bob Smith', studyHours: 8, attendance: 80, pastGrade: 72, sleepHours: 6, stressLevel: 4, participation: 'no',
        predictionResult: { prediction: 'Medium', probabilities: { High: 0.2, Medium: 0.6, Low: 0.2 } },
        timestamp: '2023-10-25T14:30:00Z',
    },
    {
        id: '3', studentName: 'Charlie Brown', studyHours: 3, attendance: 60, pastGrade: 55, sleepHours: 5, stressLevel: 5, participation: 'no',
        predictionResult: { prediction: 'Low', probabilities: { High: 0.05, Medium: 0.25, Low: 0.7 } },
        timestamp: '2023-10-24T09:15:00Z',
    },
     {
        id: '4', studentName: 'Diana Prince', studyHours: 15, attendance: 92, pastGrade: 90, sleepHours: 7, stressLevel: 3, participation: 'yes',
        predictionResult: { prediction: 'High', probabilities: { High: 0.75, Medium: 0.2, Low: 0.05 } },
        timestamp: '2023-10-23T11:00:00Z',
    }
];
