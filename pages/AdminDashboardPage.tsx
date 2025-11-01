import React, { useState, useEffect } from 'react';
import { mockStudentRecords, getPrediction } from '../services/predictionService';
import { StudentRecord, StudentPredictionInput } from '../types';
import { exportToCSV } from '../utils/csvExporter';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import SliderInput from '../components/SliderInput';

const AdminDashboardPage: React.FC = () => {
  const [records, setRecords] = useState<StudentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const initialFormState: StudentPredictionInput & { studentName: string } = {
    studentName: '',
    studyHours: 5,
    attendance: 80,
    pastGrade: 75,
    sleepHours: 7,
    stressLevel: 3,
    participation: 'yes',
  };
  const [newRecord, setNewRecord] = useState(initialFormState);

  useEffect(() => {
    // Simulate fetching data
    setTimeout(() => {
      setRecords(mockStudentRecords);
      setLoading(false);
    }, 500);
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewRecord(prev => ({ ...prev, [name]: name === 'studentName' ? value : Number(value) }));
  };

  const handleParticipationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewRecord(prev => ({ ...prev, participation: e.target.value as 'yes' | 'no' }));
  };

  const handleAddNewRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecord.studentName) {
        alert("Student name is required.");
        return;
    }
    setIsSaving(true);
    try {
        const { studentName, ...predictionInput } = newRecord;
        const predictionResult = await getPrediction(predictionInput);
        
        const newStudentRecord: StudentRecord = {
            id: Date.now().toString(),
            studentName: studentName,
            ...predictionInput,
            predictionResult: predictionResult,
            timestamp: new Date().toISOString(),
        };
        
        setRecords(prevRecords => [newStudentRecord, ...prevRecords]);
        setShowAddForm(false);
        setNewRecord(initialFormState);
    } catch (error) {
        console.error("Failed to add new record", error);
        alert("An error occurred while saving the record.");
    } finally {
        setIsSaving(false);
    }
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
      setRecords(records.filter(record => record.id !== id));
    }
  };

  const handleExport = () => {
    exportToCSV(records, 'student_performance_records');
  };

  if (loading) {
    return <div className="text-center">Loading student records...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-4xl font-bold text-academic-blue-dark">Admin Panel</h1>
            <div className="flex space-x-4">
              <Button onClick={() => setShowAddForm(true)}>Add New Record</Button>
              <Button onClick={handleExport} variant="secondary">Export to CSV</Button>
            </div>
        </div>
      
      <Card className="overflow-x-auto">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Student Prediction History</h2>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-academic-gray-light">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Prediction</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Study Hours</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Past Grade</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {records.map(record => (
              <tr key={record.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.studentName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-700">{record.predictionResult.prediction}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.studyHours}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.attendance}%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{record.pastGrade}%</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(record.timestamp).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button onClick={() => alert('Edit action is not implemented.')} className="text-indigo-600 hover:text-indigo-900 mr-4">Edit</button>
                  <button onClick={() => handleDelete(record.id)} className="text-red-600 hover:text-red-900">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
          <Card className="w-full max-w-2xl">
            <h3 className="text-2xl font-bold mb-6 text-academic-blue-dark">Add New Student Record</h3>
            <form onSubmit={handleAddNewRecord} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
              <Input label="Student Name" id="studentName" name="studentName" type="text" value={newRecord.studentName} onChange={handleFormChange} required />
              <SliderInput label="Weekly Study Hours" id="studyHours" name="studyHours" min={0} max={40} step={1} value={newRecord.studyHours} onChange={handleFormChange} />
              <SliderInput label="Attendance" id="attendance" name="attendance" min={0} max={100} step={1} value={newRecord.attendance} unit="%" onChange={handleFormChange} />
              <SliderInput label="Previous Grade" id="pastGrade" name="pastGrade" min={0} max={100} step={1} value={newRecord.pastGrade} unit="%" onChange={handleFormChange} />
              <SliderInput label="Daily Sleep Hours" id="sleepHours" name="sleepHours" min={0} max={12} step={0.5} value={newRecord.sleepHours} onChange={handleFormChange} />
              <SliderInput label="Stress Level" id="stressLevel" name="stressLevel" min={1} max={5} step={1} value={newRecord.stressLevel} onChange={handleFormChange} />
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">Class Participation</label>
                <div className="flex items-center space-x-4">
                  <label className="flex items-center"><input type="radio" name="participation" value="yes" checked={newRecord.participation === 'yes'} onChange={handleParticipationChange} className="form-radio text-academic-blue focus:ring-academic-blue" /><span className="ml-2">Yes</span></label>
                  <label className="flex items-center"><input type="radio" name="participation" value="no" checked={newRecord.participation === 'no'} onChange={handleParticipationChange} className="form-radio text-academic-blue focus:ring-academic-blue" /><span className="ml-2">No</span></label>
                </div>
              </div>
            </form>
             <div className="flex justify-end space-x-4 mt-6 pt-4 border-t">
                <Button type="button" variant="secondary" onClick={() => setShowAddForm(false)}>Cancel</Button>
                <Button type="submit" onClick={handleAddNewRecord} disabled={isSaving}>
                  {isSaving ? 'Saving...' : 'Save Record'}
                </Button>
              </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;