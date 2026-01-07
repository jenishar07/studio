export type Task = {
  id: string;
  text: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
};

export type Progress = {
  date: string; // YYYY-MM-DD
  studyMinutes: number;
};
