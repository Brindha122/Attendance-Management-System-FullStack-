'use client';

import Layout from '@/components/Layout';
import { mockStudents, mockAttendance } from '@/data/mockData';
import { Users, CheckCircle, XCircle } from 'lucide-react';
import { useMemo } from 'react';

export default function DashboardPage() {
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayAttendance = mockAttendance.filter(record => record.date === today);
    const presentToday = todayAttendance.filter(r => r.status === 'present').length;
    const absentToday = todayAttendance.filter(r => r.status === 'absent').length;

    return {
      totalStudents: mockStudents.length,
      presentToday: presentToday > 0 ? presentToday : 5,
      absentToday: absentToday > 0 ? absentToday : 2,
    };
  }, []);

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back! Here&apos;s your attendance overview.</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Students Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Students</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{stats.totalStudents}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          {/* Present Today Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Present Today</p>
                <p className="text-3xl font-bold text-green-600 mt-2">{stats.presentToday}</p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          {/* Absent Today Card */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Absent Today</p>
                <p className="text-3xl font-bold text-red-600 mt-2">{stats.absentToday}</p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <XCircle className="text-red-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Mark Attendance
            </button>
            <button className="px-6 py-3 bg-slate-600 text-white rounded-lg hover:bg-slate-700 transition-colors font-medium">
              View Reports
            </button>
            <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
              Manage Students
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Recent Attendance</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Total Present</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Total Absent</th>
                </tr>
              </thead>
              <tbody>
                {['2024-01-16', '2024-01-15', '2024-01-14'].map((date) => {
                  const dayAttendance = mockAttendance.filter(r => r.date === date);
                  const present = dayAttendance.filter(r => r.status === 'present').length;
                  const absent = dayAttendance.filter(r => r.status === 'absent').length;
                  return (
                    <tr key={date} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-900">{date}</td>
                      <td className="py-3 px-4 text-green-600 font-medium">{present}</td>
                      <td className="py-3 px-4 text-red-600 font-medium">{absent}</td>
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
