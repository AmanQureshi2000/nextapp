import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';

// GET all students
export async function GET() {
  try {
    const client = await pool.connect();
    const result = await client.query(
      'SELECT * FROM students ORDER BY id DESC'
    );
    client.release();
    
    return NextResponse.json(result.rows);
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch students' },
      { status: 500 }
    );
  }
}

// POST new student
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { first_name, last_name, email, grade, age } = body;
    
    const client = await pool.connect();
    const result = await client.query(
      `INSERT INTO students (first_name, last_name, email, grade, age)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [first_name, last_name, email, grade, age]
    );
    client.release();
    
    return NextResponse.json(result.rows[0], { status: 201 });
  } catch (error) {
    console.error('Database error:', error);
    return NextResponse.json(
      { error: 'Failed to create student' },
      { status: 500 }
    );
  }
}