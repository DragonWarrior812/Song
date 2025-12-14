import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

interface Outfit extends RowDataPacket {
  id: number;
  name: string;
  description: string;
  category_id: number | null;
  user_id: number;
  category_name: string | null;
  created_at: Date;
  updated_at: Date;
}

export const getAllOutfits = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const [outfits] = await pool.query<Outfit[]>(
      `SELECT o.*, c.name as category_name 
       FROM outfits o 
       LEFT JOIN categories c ON o.category_id = c.id 
       WHERE o.user_id = ? 
       ORDER BY o.created_at DESC`,
      [req.userId]
    );

    res.json({ outfits });
  } catch (error) {
    console.error('Get outfits error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getOutfitById = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const [outfits] = await pool.query<Outfit[]>(
      `SELECT o.*, c.name as category_name 
       FROM outfits o 
       LEFT JOIN categories c ON o.category_id = c.id 
       WHERE o.id = ? AND o.user_id = ?`,
      [id, req.userId]
    );

    if (outfits.length === 0) {
      res.status(404).json({ message: 'Outfit not found' });
      return;
    }

    res.json({ outfit: outfits[0] });
  } catch (error) {
    console.error('Get outfit error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createOutfit = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { name, description, category_id } = req.body;

    if (!name) {
      res.status(400).json({ message: 'Outfit name is required' });
      return;
    }

    // Verify category belongs to user if provided
    if (category_id) {
      const [categories] = await pool.query<RowDataPacket[]>(
        'SELECT id FROM categories WHERE id = ? AND user_id = ?',
        [category_id, req.userId]
      );

      if (categories.length === 0) {
        res.status(400).json({ message: 'Invalid category' });
        return;
      }
    }

    const [result] = await pool.query<ResultSetHeader>(
      'INSERT INTO outfits (name, description, category_id, user_id) VALUES (?, ?, ?, ?)',
      [name, description || null, category_id || null, req.userId]
    );

    res.status(201).json({
      message: 'Outfit created successfully',
      outfit: {
        id: result.insertId,
        name,
        description: description || null,
        category_id: category_id || null,
        user_id: req.userId
      }
    });
  } catch (error) {
    console.error('Create outfit error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateOutfit = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { name, description, category_id } = req.body;

    if (!name) {
      res.status(400).json({ message: 'Outfit name is required' });
      return;
    }

    // Verify category belongs to user if provided
    if (category_id) {
      const [categories] = await pool.query<RowDataPacket[]>(
        'SELECT id FROM categories WHERE id = ? AND user_id = ?',
        [category_id, req.userId]
      );

      if (categories.length === 0) {
        res.status(400).json({ message: 'Invalid category' });
        return;
      }
    }

    const [result] = await pool.query<ResultSetHeader>(
      'UPDATE outfits SET name = ?, description = ?, category_id = ? WHERE id = ? AND user_id = ?',
      [name, description || null, category_id || null, id, req.userId]
    );

    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Outfit not found' });
      return;
    }

    res.json({
      message: 'Outfit updated successfully',
      outfit: {
        id: parseInt(id),
        name,
        description: description || null,
        category_id: category_id || null
      }
    });
  } catch (error) {
    console.error('Update outfit error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteOutfit = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM outfits WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );

    if (result.affectedRows === 0) {
      res.status(404).json({ message: 'Outfit not found' });
      return;
    }

    res.json({ message: 'Outfit deleted successfully' });
  } catch (error) {
    console.error('Delete outfit error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
