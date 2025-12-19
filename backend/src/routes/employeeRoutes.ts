import express from 'express';
import { createEmployee, getEmployees, updateEmployee, deleteEmployee } from '../controllers/employeeController';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();

router.use(authenticateToken);

router.post('/', createEmployee);
router.get('/', getEmployees);
router.put('/', updateEmployee);
router.delete('/:id', deleteEmployee);

export default router;