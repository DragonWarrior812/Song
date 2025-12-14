import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

interface Category extends RowDataPacket {
  id: number;
  name: string;
  description: string;
  user_id: number;
  created_at: Date;
  updated_at: Date;
}

export const getAllCategories = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [categories] = await pool.query<Category[]>(
      'SELECT * FROM categories WHERE user_id = ? ORDER BY created_at DESC',
      [req.userId]
    );

    res.json({ categories });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getCategoryById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const [categories] = await pool.query<Category[]>(
      'SELECT * FROM categories WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (categories.length === 0) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }

    res.json({ category: categories[0] });
  } catch (error) {
    console.error('Get category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description } = req.body;

    if (!name) {
      res.status(400).json({ message: 'Category name is required' });
      return;
    }

    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO categories (name, description, user_id) VALUES (?, ?, ?)',
      [name, description || null, req.userId]
    );

    res.status(201).json({
      message: 'Category created successfully',
      category: {
        id: result.insertId,
        name,
        description: description || null,
        user_id: req.userId
      }
    });
  } catch (error) {
    console.error('Create category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!name) {
      res.status(400).json({ message: 'Category name is required' });
      return;
    }

    const [result] = await pool.query<ResultSetHeader>(
      'UPDATE categories SET name = ?, description = ? WHERE id = ? AND user_id = ?',
      [name, description || null, id, req.userId]
    );

    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }

    res.json({
      message: 'Category updated successfully',
      category: {
        id: parseInt(id),
        name,
        description: description || null
      }
    });
  } catch (error) {
    console.error('Update category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteCategory = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM categories WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Category not found' });
      return;
    }

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Delete category error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
