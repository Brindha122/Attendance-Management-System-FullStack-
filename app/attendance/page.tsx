'use client';

import Layout from '@/components/Layout';
import { mockStudents, mockAttendance, AttendanceRecord } from '@/data/mockData';
import { useState, useMemo } from 'react';
import { Check, X, Save } from 'lucide-react';

export default function AttendancePage() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(mockAttendance);

  const [statusMap, setStatusMap] = useState<{ [key: string]: 'present' | 'absent' | '' }>(() => {
    const map: { [key: string]: 'present' | 'absent' | '' } = {};
    mockStudents.forEach(student => {
      const record = mockAttendance.find(
        r => r.studentId === student.id && r.date === new Date().toISOString().split('T')[0]
      );
      map[student.id] = record ? record.status : '';
    });
    return map;
  });

  const stats = useMemo(() => {
    const statuses = Object.values(statusMap).filter(s => s !== '');
    const present = statuses.filter(s => s === 'present').length;
    const absent = statuses.filter(s => s === 'absent').length;
    return { present, absent, total: present + absent };
  }, [statusMap]);

  const handleStatusChange = (studentId: string, status: 'present' | 'absent') => {
    setStatusMap(prev => ({
      ...prev,
      [studentId]: prev[studentId] === status ? '' : status,
    }));
  };

  const handleSaveAttendance = () => {
    const newRecords = mockStudents
      .filter(student => statusMap[student.id] !== '')
      .map(student => ({
        date: selectedDate,
        studentId: student.id,
        status: statusMap[student.id] as 'present' | 'absent',
      }));

    const updatedAttendance = [
      ...attendance.filter(r => r.date !== selectedDate),
      ...newRecords,
    ];

    setAttendance(updatedAttendance);
    alert('Attendance saved successfully!');
  };

  const handleClearAll = () => {
    setStatusMap(
      Object.fromEntries(mockStudents.map(s => [s.id, '']))
    );
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Mark Attendance</h1>
          <p className="text-gray-600 mt-2">Select date and mark attendance for students.</p>
        </div>

        {/* Date and Controls */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col md:flex-row gap-6 items-start md:items-end">
            {/* Date Picker */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Statistics */}
            <div className="flex gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">Present</p>
                <p className="text-2xl font-bold text-green-600">{stats.present}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Absent</p>
                <p className="text-2xl font-bold text-red-600">{stats.absent}</p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-2xl font-bold text-slate-900">{stats.total}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Attendance Checklist */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
            {mockStudents.map((student) => (
              <div key={student.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{student.name}</p>
                    <p className="text-sm text-gray-600">{student.rollNumber}</p>
                    <p className="text-xs text-gray-500 mt-1">{student.department}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleStatusChange(student.id, 'present')}
                      className={`p-2 rounded-lg transition-colors ${
                        statusMap[student.id] === 'present'
                          ? 'bg-green-100 text-green-600'
                          : 'bg-gray-100 text-gray-500 hover:bg-green-50'
                      }`}
                      title="Mark Present"
                    >
                      <Check size={20} />
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'absent')}
                      className={`p-2 rounded-lg transition-colors ${
                        statusMap[student.id] === 'absent'
                          ? 'bg-red-100 text-red-600'
                          : 'bg-gray-100 text-gray-500 hover:bg-red-50'
                      }`}
                      title="Mark Absent"
                    >
                      <X size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handleSaveAttendance}
            className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Save size={20} />
            Save Attendance
          </button>
          <button
            onClick={handleClearAll}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            Clear All
          </button>
        </div>
      </div>
    </Layout>
  );
}
