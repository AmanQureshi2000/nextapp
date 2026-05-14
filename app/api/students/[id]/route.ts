import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

// GET single student
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }  // Note: params is a Promise
) {
  try {
    const { id } = await params;  // 👈 AWAIT the params first
    
    const client = await pool.connect();
    const result = await client.query(
      'SELECT * FROM students WHERE id = $1',
      [id]  // 👈 Use the unwrapped id
    );
    client.release();
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch student' },
      { status: 500 }
    );
  }
}

// PUT update student
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }  // 👈 Promise type
) {
  try {
    const { id } = await params;  // 👈 AWAIT here too
    const body = await request.json();
    const { first_name, last_name, email, grade, age } = body;
    
    const client = await pool.connect();
    const result = await client.query(
      `UPDATE students 
       SET first_name = $1, last_name = $2, email = $3, grade = $4, age = $5,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [first_name, last_name, email, grade, age, id]  // 👈 Use unwrapped id
    );
    client.release();
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(result.rows[0]);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to update student' },
      { status: 500 }
    );
  }
}

// DELETE student
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }  // 👈 Promise type
) {
  try {
    const { id } = await params;  // 👈 AWAIT here too
    
    const client = await pool.connect();
    const result = await client.query(
      'DELETE FROM students WHERE id = $1 RETURNING *',
      [id]  // 👈 Use unwrapped id
    );
    client.release();
    
    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to delete student' },
      { status: 500 }
    );
  }
}