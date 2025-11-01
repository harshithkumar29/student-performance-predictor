
import { StudentRecord } from '../types';

export const exportToCSV = (data: StudentRecord[], filename: string): void => {
  const headers = [
    'ID', 'Student Name', 'Prediction', 'High Prob (%)', 'Medium Prob (%)', 'Low Prob (%)',
    'Study Hours', 'Attendance (%)', 'Past Grade (%)', 'Sleep Hours', 'Stress Level', 'Participation', 'Timestamp'
  ];

  const rows = data.map(record => [
    record.id,
    record.studentName,
    record.predictionResult.prediction,
    (record.predictionResult.probabilities.High * 100).toFixed(2),
    (record.predictionResult.probabilities.Medium * 100).toFixed(2),
    (record.predictionResult.probabilities.Low * 100).toFixed(2),
    record.studyHours,
    record.attendance,
    record.pastGrade,
    record.sleepHours,
    record.stressLevel,
    record.participation,
    new Date(record.timestamp).toISOString(),
  ].join(','));

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  
  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
};
