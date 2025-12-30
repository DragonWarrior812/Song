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

export const getOrigins = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const [origins] = await pool.query<RowDataPacket[]>('SELECT id, city FROM origins');
        res.status(200).json(origins);
    } catch (error) {
        console.error('Get origins error:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

export const getTrails = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const { status, supplier, date } = req.query;
        console.log('status:', status, 'supplier:', supplier, 'date:', date);
        // Process parameters - convert 'All' to null
        const statusId = status && status !== 'All' ? status : null;
        const supplierId = supplier && supplier !== 'All' ? supplier : null;
        // Default to current month if no date provided
        const dateParam = date ? String(date) : new Date().toISOString().slice(0, 7); // "YYYY-MM" format
        // Build dynamic parameters array
        const params: (string | number)[] = [];
        
        let sql = `
            SELECT
                t.id,
                t.po_number,
                DATE_FORMAT(t.invoice_date, '%Y-%m-%d') AS invoice_date,
                s.name AS supplier,
                o.city,
                p.name AS packaging,
                t.quantity,
                t.weight_lbs,
                t.validated_po,
                DATE_FORMAT(t.arrival_date, '%Y-%m-%d') AS arrival_date,
                t.truck_code,
                l.code AS location,
                st.name AS status
            FROM trailers t
                JOIN suppliers s ON t.supplier_id = s.id
                JOIN origins o ON t.origin_id = o.id
                JOIN packaging_types p ON t.packaging_type_id = p.id
                JOIN locations l ON t.location_id = l.id
                JOIN statuses st ON t.status_id = st.id
            WHERE 1=1
        `;
        
        // Dynamically add conditions and parameters
        if (statusId) {
            sql += ` AND t.status_id = ?`;
            params.push(String(statusId));
        }
        
        if (supplierId) {
            sql += ` AND t.supplier_id = ?`;
            params.push(String(supplierId));
        }
        
        if (dateParam) {
            sql += ` AND DATE_FORMAT(t.arrival_date, '%Y-%m') = ?`;
            params.push(dateParam);
        }
        
        sql += ` ORDER BY t.invoice_date DESC`;
        
        const [trails] = await pool.query<RowDataPacket[]>(sql, params);
        console.log('trails:', trails);
        res.status(200).json(trails);
    } catch (error) {
        console.error("Get trails error:", error);
        res.status(500).json({ message: "Server error" });
    }
};

export const getPackagings = async (req: AuthRequest, res: Response): Promise<void> => {
    try {
        const [packagings] = await pool.query<RowDataPacket[]>('SELECT id, name FROM packaging_types');
        res.status(200).json(packagings);
    } catch (error) {
        console.error('Get packagings error:', error);
        res.status(500).json({ message: 'Server error' });
    }
}