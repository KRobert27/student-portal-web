import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import secret from '../secret.js';
import { getUserByUserName } from '../db/users.js';
import { checkEmptyFields } from '../validators/validatelogin.js';

const router = express.Router();

router.get('/login', (req, res) => {
  res.render('login', { msg: '', user: req.user });
});

router.post('/login', express.urlencoded({ extended: true }), async (req, res) => {
  try {
    if (!checkEmptyFields(req.body)) {
      res.render('login', { msg: 'All fields are required !', user: req.user });
      return;
    }

    const { username, password } = req.body;
    const user = await getUserByUserName(username);

    if (user.length === 0) {
      res.status(401).render('login', { msg: 'Invalid username or password !', user: req.user });
      return;
    }

    const correctPassword = await bcrypt.compare(password, user.Password);
    if (!correctPassword) {
      res.status(401).render('login', { msg: 'Invalid username or password !', user: req.user });
      return;
    }
    const token = jwt.sign({ username, role: user.Role, userID: user.UserID }, secret, { expiresIn: '1h' });
    res.cookie('auth', token, { httpOnly: true, sameSite: 'strict' });
    res.status(200).redirect('/');
  } catch (error) {
    res.status(500).render('error', { message: `Selection unsuccessful: ${error.message}`, user: req.user });
  }
});

export default router;
