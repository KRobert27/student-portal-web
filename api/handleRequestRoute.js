import express from 'express';
import { authorize } from '../middlewares/middleware.js';
import { getSubject } from '../db/subjects.js';
import {
  addRequest,
  acceptRequest,
  rejectRequest,
  getRequestByID,
  insertIntoTimetable,
  deleteFromTimetable,
} from '../db/request.js';

const router = express.Router();

router.post('/request/makeRequest', authorize(['admin', 'teacher']), async (req, res) => {
  try {
    const { day, startTime, subject, want } = req.body;
    const teacherID = req.user.UserID;

    const subjects = await getSubject(subject);
    const ownerSubject = subjects[0];

    if (req.user.UserID !== ownerSubject.OwnerID && req.user.Role !== 'admin') {
      res.status(403).json({ success: false });
      return;
    }

    await addRequest(teacherID, subject, day, startTime, want);

    res.status(200).json({ success: true, subjectName: ownerSubject.SubjectName, status: 'Pending' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

router.post('/request/handleRequest', authorize(['admin']), async (req, res) => {
  try {
    const { requestID, action, want } = req.body;
    if (action === 'Accepted') {
      await acceptRequest(requestID);
      const request = await getRequestByID(requestID);
      if (want === 'yes') {
        await insertIntoTimetable(request.UserName, request.SubjectName, request.Day, request.Hour);
      } else {
        await deleteFromTimetable(request.UserName, request.SubjectName, request.Day, request.Hour);
      }
    } else {
      await rejectRequest(requestID);
    }

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

export default router;
