import { Request, Response, NextFunction } from 'express';

// Define roles and their permissions
const rolesPermissions = {
  admin: ['create', 'read', 'update', 'delete'],
  user: ['read', 'create'],
  viewer: ['read']
};

// Middleware function for role-based access control
export function rbac(permission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    const userRole = req.user.role; // Assume user's role is set on the request object
    const allowedPermissions = rolesPermissions[userRole];
    if (!allowedPermissions || !allowedPermissions.includes(permission)) {
      return res.status(403).json({ message: 'Forbidden: You do not have permission to perform this action.' });
    }
    next();
  };
}