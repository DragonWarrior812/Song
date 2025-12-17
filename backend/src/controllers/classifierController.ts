import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

interface Classifier extends RowDataPacket {
  id: number;
  user_id: number;
  process_name: string;
  process_kind: string;
  process_count: number;
  created_at: Date;
  updated_at: Date;
}

export const createClassifier = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
   const { employeeId, processId, categoryId, count } = req.body;
   const [result] = await pool.query<ResultSetHeader>(
    'INSERT INTO classifiers (employeeId, processId, categoryId, count, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
    [employeeId, processId, categoryId, count, new Date(), new Date()]
   );

   res.status(200).json({ status: 200, message: 'success', id: result.insertId });
  } catch (error) {
    console.error('Create claseador error:', error);
    res.status(500).json({ status: 500, message: 'Server error' });
  }
}

export const getEmployees = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [employees] = await pool.query<RowDataPacket[]>('SELECT id, username FROM users');
    res.status(200).json(employees);
  } catch (error) {
    console.error('Get employees error:', error);
    res.status(500).json({ message: 'Server error' });
  }
}

export const getClaProcesses = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [processes] = await pool.query<RowDataPacket[]>(`SELECT id, name FROM claProcess WHERE type='cla'`);
    res.status(200).json(processes);
  } catch (error) {
    console.error('Get processes error:', error);
    res.status(500).json({ message: 'Server error' });
  }
}

export const getClaCategories = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [categories] = await pool.query<RowDataPacket[]>('SELECT id, name, cla_id, price FROM claCategories');
    res.status(200).json(categories);
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
}

export const getClassifiers = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    // Default to today's date if not provided
    const today = new Date().toISOString().split('T')[0];
    const { startDate, endDate, employeeId } = req.query;
    const startParam = startDate ? startDate : today;
    const endParam = endDate ? endDate : today;
    const employeeParam = employeeId ? Number(employeeId) : 0;
    let query1 = '';
    if (employeeParam > 0) {
      query1 = `AND c.employeeId = ?`;
    }
    const query = `
      SELECT
        c.id,
        u.username,
        cp.name as process,
        cc.name as category,
        c.count,
        cc.price,
        DATE_FORMAT(c.created_at, '%Y-%m-%d') as created_at
      FROM classifiers c
      LEFT JOIN users u ON u.id = c.employeeId
      LEFT JOIN claProcess cp ON cp.id = c.processId
      LEFT JOIN claCategories cc ON cc.id = c.categoryId
      WHERE DATE(c.created_at) BETWEEN ? AND ?
      ${query1}
      ORDER BY c.created_at DESC  
    `;
    let classifiers = [];
    if(employeeParam > 0) {
      [classifiers] = await pool.query<RowDataPacket[]>(query, [startParam, endParam, employeeParam]);
    } else {
      [classifiers] = await pool.query<RowDataPacket[]>(query, [startParam, endParam]);
    }
    
    res.status(200).json(classifiers);
  } catch (error) {
    console.error('Get classifiers error:', error);
    res.status(500).json({ message: 'Server error' });
  }
}