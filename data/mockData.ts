export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  department: string;
}

export interface AttendanceRecord {
  date: string;
  studentId: string;
  status: 'present' | 'absent';
}

export const mockStudents: Student[] = [
  { id: '1', name: 'Arjun Patel', rollNumber: 'CS001', department: 'Computer Science' },
  { id: '2', name: 'Priya Sharma', rollNumber: 'CS002', department: 'Computer Science' },
  { id: '3', name: 'Raj Kumar', rollNumber: 'CS003', department: 'Computer Science' },
  { id: '4', name: 'Neha Singh', rollNumber: 'CS004', department: 'Computer Science' },
  { id: '5', name: 'Rahul Gupta', rollNumber: 'CS005', department: 'Computer Science' },
  { id: '6', name: 'Anjali Verma', rollNumber: 'ECE001', department: 'Electronics' },
  { id: '7', name: 'Vikram Reddy', rollNumber: 'ECE002', department: 'Electronics' },
  { id: '8', name: 'Shreya Nair', rollNumber: 'ME001', department: 'Mechanical' },
];

export const mockAttendance: AttendanceRecord[] = [
  { date: '2024-01-15', studentId: '1', status: 'present' },
  { date: '2024-01-15', studentId: '2', status: 'present' },
  { date: '2024-01-15', studentId: '3', status: 'absent' },
  { date: '2024-01-15', studentId: '4', status: 'present' },
  { date: '2024-01-15', studentId: '5', status: 'present' },
  { date: '2024-01-15', studentId: '6', status: 'absent' },
  { date: '2024-01-15', studentId: '7', status: 'present' },
  { date: '2024-01-15', studentId: '8', status: 'present' },
  { date: '2024-01-16', studentId: '1', status: 'present' },
  { date: '2024-01-16', studentId: '2', status: 'absent' },
  { date: '2024-01-16', studentId: '3', status: 'present' },
];
