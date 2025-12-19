import { Request, Response } from 'express';
import pool from '../config/database';
import bcrypt from 'bcryptjs';
import { RowDataPacket, ResultSetHeader } from 'mysql2';
import { AuthRequest } from '../middleware/auth';

interface User extends RowDataPacket {
    id: number;
    username: string;
    email: string;
    address: string;
    phone: string;
    password: string;
    role: string;
};

export const createEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { username, email, address, phone, password, role } = req.body;
        const [existingUsers] = await pool.query<User[]>(
            'SELECT * FROM users WHERE email = ? OR username = ?',
            [email, username]
        );
        if (existingUsers.length > 0) {
            res.status(400).json({ status: 400, message: 'User already exists' });
            return;
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const [result] = await pool.query<ResultSetHeader>(
            'INSERT INTO users (username, email, address, phone, password, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [username, email, address, phone, hashedPassword, role, new Date(), new Date()]
        );
        res.status(200).json({ status: 200, message: 'User registered successfully', id: result.insertId });
    } catch (error) {
        console.error('Create employee error:', error);
        res.status(500).json({ status: 500, message: 'Server error' });
    }
}

export const getEmployees = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const [employees] = await pool.query<User[]>('SELECT id, username, email, address, phone, password, role FROM users WHERE active = 1');
        res.status(200).json(employees);
    } catch (error) {
        console.error('Get employees error:', error);
        res.status(500).json({ status: 500, message: 'Server error' });
    }
}

export const updateEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id, username, email, address, phone, password, role } = req.body;
        const [result] = await pool.query<ResultSetHeader>(
            'UPDATE users SET username = ?, email = ?, address = ?, phone = ?, password = ?, role = ? WHERE id = ?',
            [username, email, address, phone, password, role, id]
        );
        res.status(200).json({ status: 200, message: 'success', id: result.insertId });
    } catch (error) {
        console.error('Update employee error:', error);
        res.status(500).json({ status: 500, message: 'Server error' });
    }
}

export const deleteEmployee = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { id } = req.params;
        console.log('id---------------', id);
        const [result] = await pool.query<ResultSetHeader>(
            'UPDATE users SET active = 0 WHERE id = ?',
            [id]
        );
        res.status(200).json({ status: 200, message: 'User deleted successfully', id: result.insertId });
    } catch (error) {
        console.error('Delete employee error:', error);
        res.status(500).json({ status: 500, message: 'Server error' });
    }
}