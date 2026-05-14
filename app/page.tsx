'use client';

import { useEffect, useState } from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

interface Student {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  grade: string;
  age: number;
  enrollment_date: string;
}

export default function Home() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  // Fetch students
  const fetchStudents = async () => {
    try {
      const response = await fetch('/api/students');
      const data = await response.json();
      setStudents(data);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // Add student
  const addStudent = async (student: Omit<Student, 'id' | 'enrollment_date'>) => {
    try {
      const response = await fetch('/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      });
      
      if (response.ok) {
        fetchStudents();
      }
    } catch (error) {
      console.error('Error adding student:', error);
    }
  };

  // Update student
  const updateStudent = async (id: number, student: Partial<Student>) => {
    try {
      const response = await fetch(`/api/students/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(student),
      });
      
      if (response.ok) {
        fetchStudents();
        setEditingStudent(null);
      }
    } catch (error) {
      console.error('Error updating student:', error);
    }
  };

  // Delete student
  const deleteStudent = async (id: number) => {
    if (!confirm('Are you sure you want to delete this student?')) return;
    
    try {
      const response = await fetch(`/api/students/${id}`, {
        method: 'DELETE',
      });
      
      if (response.ok) {
        fetchStudents();
      }
    } catch (error) {
      console.error('Error deleting student:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Student Management System
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">
                {editingStudent ? 'Edit Student' : 'Add New Student'}
              </h2>
              <StudentForm
                onSubmit={editingStudent ? 
                  (data) => updateStudent(editingStudent.id, data) : 
                  addStudent
                }
                initialData={editingStudent}
                onCancel={() => setEditingStudent(null)}
              />
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-4">Student List</h2>
              {loading ? (
                <p className="text-center text-gray-500">Loading...</p>
              ) : (
                <StudentList
                  students={students}
                  onEdit={setEditingStudent}
                  onDelete={deleteStudent}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}