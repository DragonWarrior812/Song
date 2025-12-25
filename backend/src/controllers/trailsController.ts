import { Response } from 'express';
import pool from '../config/database';
import { AuthRequest } from '../middleware/auth';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export const getStatuses = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const [statuses] = await pool.query<RowDataPacket[]>('SELECT id, name FROM statuses');
        res.status(200).json(statuses);
    } catch (error) {
        console.error('Get statuses error:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

export const getSuppliers = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const [suppliers] = await pool.query<RowDataPacket[]>('SELECT id, name FROM suppliers');
        res.status(200).json(suppliers);
    } catch (error) {
        console.error('Get suppliers error:', error);
        res.status(500).json({ message: 'Server error' });
    }
}