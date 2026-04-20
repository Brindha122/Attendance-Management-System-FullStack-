'use client';

import Layout from '@/components/Layout';
import { mockStudents, mockAttendance } from '@/data/mockData';
import { useMemo } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function ReportsPage() {
  const { attendanceSummary, studentAttendance, dailyStats } = useMemo(() => {
    // Overall attendance summary
    const uniqueDates = [...new Set(mockAttendance.map(r => r.date))];

    // Student-wise attendance
    const studentAttendanceData = mockStudents.map(student => {
      const records = mockAttendance.filter(r => r.studentId === student.id);
      const present = records.filter(r => r.status === 'present').length;
      const absent = records.filter(r => r.status === 'absent').length;
      const percentage = records.length > 0 ? Math.round((present / records.length) * 100) : 0;

      return {
        name: student.name,
        present,
        absent,
        percentage,
        rollNumber: student.rollNumber,
      };
    });

    // Daily attendance summary
    const dailyData = uniqueDates.sort().map(date => {
      const dayRecords = mockAttendance.filter(r => r.date === date);
      const present = dayRecords.filter(r => r.status === 'present').length;
      const absent = dayRecords.filter(r => r.status === 'absent').length;

      return {
        date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        present,
        absent,
      };
    });

    // Overall summary
    const totalPresent = mockAttendance.filter(r => r.status === 'present').length;
    const totalAbsent = mockAttendance.filter(r => r.status === 'absent').length;

    const attendanceSummary = [
      { name: 'Present', value: totalPresent, color: '#10b981' },
      { name: 'Absent', value: totalAbsent, color: '#ef4444' },
    ];

    return { attendanceSummary, studentAttendance: studentAttendanceData, dailyStats: dailyData };
  }, []);

  const overallPercentage = useMemo(() => {
    const total = attendanceSummary.reduce((sum, item) => sum + item.value, 0);
    return total > 0 ? Math.round((attendanceSummary[0].value / total) * 100) : 0;
  }, [attendanceSummary]);

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Attendance Reports</h1>
          <p className="text-gray-600 mt-2">View detailed attendance statistics and analytics.</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium">Total Attendance Records</p>
            <p className="text-3xl font-bold text-slate-900 mt-2">
              {attendanceSummary.reduce((sum, item) => sum + item.value, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium">Overall Attendance Rate</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{overallPercentage}%</p>
          </div>
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <p className="text-gray-600 text-sm font-medium">Total Students</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{mockStudents.length}</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie Chart - Overall Attendance */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Overall Attendance Distribution</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={attendanceSummary}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {attendanceSummary.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - Daily Attendance */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Daily Attendance Trend</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={dailyStats}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="present" fill="#10b981" name="Present" />
                <Bar dataKey="absent" fill="#ef4444" name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Line Chart - Attendance Rate Over Time */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Attendance Rate Over Time</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dailyStats.map(day => ({
              ...day,
              rate: day.present + day.absent > 0
                ? Math.round((day.present / (day.present + day.absent)) * 100)
                : 0,
            }))}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="rate"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                name="Attendance Rate (%)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Student Attendance Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold text-slate-900">Student Attendance Summary</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Student Name</th>
                  <th className="text-left py-4 px-6 font-semibold text-gray-700">Roll Number</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-700">Present</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-700">Absent</th>
                  <th className="text-center py-4 px-6 font-semibold text-gray-700">Attendance %</th>
                </tr>
              </thead>
              <tbody>
                {mockStudents.map((student) => {
                  const studentData = studentAttendance.find(s => s.rollNumber === student.rollNumber);
                  return (
                    <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-6 text-gray-900 font-medium">{student.name}</td>
                      <td className="py-4 px-6 text-gray-700">{student.rollNumber}</td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full font-medium">
                          {studentData?.present || 0}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="inline-block px-3 py-1 bg-red-100 text-red-700 rounded-full font-medium">
                          {studentData?.absent || 0}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <span className="font-bold text-slate-900">{studentData?.percentage || 0}%</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
