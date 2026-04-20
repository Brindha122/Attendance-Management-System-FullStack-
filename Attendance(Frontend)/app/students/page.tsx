'use client';

import Layout from '@/components/Layout';
import { useState, useEffect } from 'react';
import { Edit2, Trash2, Plus, X } from 'lucide-react';

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    rollNumber: '',
    department: ''
  });

  // ✅ FETCH STUDENTS FROM BACKEND
  const fetchStudents = async () => {
    const res = await fetch('http://localhost:8080/students');
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ✅ ADD STUDENT
    if (!editingId) {
      await fetch('http://localhost:8080/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
    }

    // (Optional: update logic later)

    fetchStudents(); // refresh
    setShowModal(false);
    setFormData({ name: '', rollNumber: '', department: '' });
  };

  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:8080/students/${id}`, {
      method: 'DELETE'
    });
    fetchStudents();
  };

  return (
    <Layout>
      <div className="space-y-8">

        {/* Header */}
        <div className="flex justify-between">
          <h1 className="text-2xl font-bold">Students</h1>
          <button onClick={() => setShowModal(true)} className="bg-blue-600 text-white px-4 py-2 rounded">
            <Plus size={18} /> Add Student
          </button>
        </div>

        {/* Table */}
        <table className="w-full border">
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll</th>
              <th>Dept</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.rollNumber}</td>
                <td>{s.department}</td>
                <td>
                  <button onClick={() => handleDelete(s.id)}>
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Modal */}
        {showModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded">

              <form onSubmit={handleSubmit} className="space-y-3">

                <input
                  placeholder="Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <input
                  placeholder="Roll Number"
                  value={formData.rollNumber}
                  onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                />

                <input
                  placeholder="Department"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                />

                <button type="submit" className="bg-green-600 text-white px-4 py-2">
                  Add
                </button>

              </form>

            </div>
          </div>
        )}

      </div>
    </Layout>
  );
}