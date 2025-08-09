import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { User, Role } from '../types'; // Assume we have defined User and Role types

const router = express.Router();
const pool = new Pool();

// Middleware for authentication
const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        jwt.verify(token, process.env.JWT_SECRET as string, (err, user) => {
            if (err) {
                return res.sendStatus(403);
            }
            req.user = user;
            next();
        });
    } else {
        res.sendStatus(401);
    }
};

// Middleware for role-based access control
const authorizeRole = (role: Role) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (req.user.role !== role) {
            return res.sendStatus(403);
        }
        next();
    };
};

// POST /api/users/login - User authentication
router.post('/login',
    body('username').isString(),
    body('password').isString(),
    async (req: Request, res: Response) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { username, password } = req.body;

        try {
            const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
            const user = result.rows[0];

            if (!user) {
                return res.status(401).json({ message: 'Invalid username or password' });
            }

            const match = await bcrypt.compare(password, user.password_hash);

            if (!match) {
                return res.status(401).json({ message: 'Invalid username or password' });
            }

            const accessToken = jwt.sign({ username: user.username, role: user.role }, process.env.JWT_SECRET as string, { expiresIn: '1h' });

            res.json({ accessToken });
        } catch (error) {
            console.error('Error during login:', error);
            res.status(500).json({ message: 'Internal server error' });
        }
    }
);

// GET /api/users/:id - Retrieve user details
router.get('/:id', authenticateJWT, authorizeRole('admin'), async (req: Request, res: Response) => {
    const { id } = req.params;

    try {
        const result = await pool.query('SELECT id, username, role FROM users WHERE id = $1', [id]);
        const user = result.rows[0];

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        console.error('Error retrieving user:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

export default router;
