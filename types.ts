
export enum Role {
  Student = 'student',
  Admin = 'admin',
}

export interface User {
  id: string;
  username: string;
  role: Role;
}

export interface StudentPredictionInput {
  studyHours: number;
  attendance: number;
  pastGrade: number;
  sleepHours: number;
  stressLevel: number;
  participation: 'yes' | 'no';
}

export interface PredictionResult {
  prediction: 'High' | 'Medium' | 'Low';
  probabilities: {
    High: number;
    Medium: number;
    Low: number;
  };
}

export interface StudentRecord extends StudentPredictionInput {
  id: string;
  studentName: string;
  predictionResult: PredictionResult;
  timestamp: string;
}
