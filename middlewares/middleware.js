import jwt from 'jsonwebtoken';
import secret from '../secret.js';

export const checkAuth = (req, res, next) => {
  try {
    const token = req.cookies.auth;
    req.user = '';
    if (token) {
      const tk = jwt.verify(token, secret);
      req.user = {};
      req.user.UserName = tk.username;
      req.user.Role = tk.role;
      req.user.UserID = tk.userID;
    }
    if (req.url === '/login' || req.url === '/' || /^\/subjects\/\d+\/getExtraData$/.test(req.url)) {
      next();
      return;
    }

    if (!token) {
      res.status(401).redirect('/login');
      return;
    }

    next();
  } catch (error) {
    res.status(401).redirect('/login');
  }
};

export const authorize =
  (roles = ['admin', 'teacher', 'student']) =>
  (req, res, next) => {
    if (!req.user) {
      res.status(401).redirect('/login');
    } else if (!roles.includes(req.user.Role)) {
      res.status(403).redirect('/');
    } else {
      next();
    }
  };
