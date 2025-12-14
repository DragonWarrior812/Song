import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export const getCategories = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const [categories] = await pool.query<RowDataPacket[]>('SELECT id, name FROM claCategories where cla_id = 5');
      res.status(200).json(categories);
    } catch (error) {
      console.error('Get categories error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }