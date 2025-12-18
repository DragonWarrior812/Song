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

  export const createProduct = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const { employeeId, dobladora, productDate, categoryId, quantity, position } = req.body;
      const [result] = await pool.query<ResultSetHeader>(
        'INSERT INTO products (employeeId, dobladora, productDate, categoryId, quantity, position) VALUES (?, ?, ?, ?, ?, ?)',
        [employeeId, dobladora, productDate, categoryId, quantity, position]
      );
      res.status(200).json({ message: 'Product created successfully', id: result.insertId });
    } catch (error) {
      console.error('Create product error:', error);
      res.status(500).json({ status: 500, message: 'Server error' });
    }
  }
  export const getProducts = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const { startDate, endDate, employeeId } = req.query;
      
      const startParam = (startDate as string) || today;
      const endParam = (endDate as string) || today;
      const employeeParam = employeeId ? Number(employeeId) : 0;
      let query: string;
      let params: (string | number)[];
      
      if (employeeParam > 0) {
        query = `
          SELECT 
            id, 
            employeeId,
            dobladora,
            categoryId,
            quantity,
            position, 
            DATE_FORMAT(created_at, '%Y-%m-%d') as created_at
          FROM products
          WHERE DATE(created_at) BETWEEN ? AND ? 
            AND employeeId = ?
        `;
        params = [startParam, endParam, employeeParam];
      } else {
        query = `
          SELECT 
            categoryId,
            CONVERT(SUM(quantity),UNSIGNED) as quantity,
            DATE_FORMAT(created_at, '%Y-%m-%d') as created_at
          FROM products
          WHERE DATE(created_at) BETWEEN ? AND ?
          GROUP BY categoryId, created_at
        `;
        params = [startParam, endParam];
      }
      const [products] = await pool.query<RowDataPacket[]>(query, params);
      console.log('products---------------', products);
      res.status(200).json(products);
    } catch (error) {
      console.error('Get products error:', error);
      res.status(500).json({ message: 'Server error' });
    }
  }