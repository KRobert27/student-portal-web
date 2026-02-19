import express from 'express';

const router = express.Router();

router.get('/logout', (req, res) => {
  res.clearCookie('auth');
  res.redirect('/login');
});

export default router;
