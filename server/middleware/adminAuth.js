import jwt from "jsonwebtoken";
import Admin from "../models/AdminModel.js";

export const adminAuth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if it's an admin token
    if (decoded.type !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }

    const admin = await Admin.findById(decoded.id).select('-passwordHash');
    if (!admin || !admin.isActive) {
      return res.status(401).json({ message: 'Invalid token or admin deactivated.' });
    }

    req.admin = admin;
    next();
  } catch (err) {
    res.status(400).json({ message: 'Invalid token.' });
  }
};

export const checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    if (!req.admin.permissions.includes(requiredPermission) && req.admin.role !== 'super_admin') {
      return res.status(403).json({ message: 'Insufficient permissions.' });
    }
    next();
  };
};

export const superAdminOnly = (req, res, next) => {
  if (req.admin.role !== 'super_admin') {
    return res.status(403).json({ message: 'Super admin access required.' });
  }
  next();
};
