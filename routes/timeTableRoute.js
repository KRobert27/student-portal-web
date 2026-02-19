import express from 'express';
import { authorize } from '../middlewares/middleware.js';
import { getMyRequests, getAllRequests, getTimetableDataForDay } from '../db/request.js';
import { getOwnSubjects } from '../db/subjects.js';

const router = express.Router();

router.get('/timetable', authorize(['admin', 'teacher', 'student']), (req, res) => {
  try {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    res.status(200).render('timeTable', { days, user: req.user });
  } catch (err) {
    res.status(500).render('error', { message: `TimeTable render fail: ${err.message}`, user: req.user });
  }
});

router.get('/timetable/:day', authorize(['admin', 'teacher', 'student']), async (req, res) => {
  try {
    const { day } = req.params;
    const requests = await getTimetableDataForDay(day);
    res.status(200).render('oneday', { day, requests, user: req.user });
  } catch (err) {
    res.status(500).render('error', { message: `TimeTable/Day render fail: ${err.message}`, user: req.user });
  }
});

router.get('/requests', authorize(['admin', 'teacher']), async (req, res) => {
  try {
    let requests;
    if (req.user.Role === 'admin') {
      requests = await getAllRequests();
    } else {
      requests = await getMyRequests(req.user.UserID);
    }

    const ownSubjects = await getOwnSubjects(req.user.UserID);

    res.status(200).render('request', { requests, subjects: ownSubjects, user: req.user });
  } catch (err) {
    res.status(500).render('error', { message: `Request render fail: ${err.message}`, user: req.user });
  }
});

export default router;
