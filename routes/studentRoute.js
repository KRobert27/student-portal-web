import express from 'express';
import { getAllStudentsNotInSubject, getStudentsInSubject } from '../db/student.js';
import { getSubject } from '../db/subjects.js';
import { authorize } from '../middlewares/middleware.js';
import { getUser } from '../db/users.js';

const router = express.Router();

router.get('/students/:subjectID/addStudent', authorize(['admin', 'teacher']), async (req, res) => {
  try {
    const students = await getAllStudentsNotInSubject();
    const sID = req.params.subjectID;

    const subjects = await getSubject(req.params.subjectID);
    const subject = subjects[0];
    let isOwner = false;

    if (req.user.UserID === subject.OwnerID) {
      isOwner = true;
    }

    res.status(200).render('students', { msg: '', students, user: req.user, subjectID: sID, isOwner });
  } catch (err) {
    res.status(500).render('error', { message: `Add student fail ${err.message}`, user: req.user });
  }
});

router.get('/students/:subjectID/viewStudents', async (req, res) => {
  try {
    const subjects = await getSubject(req.params.subjectID);
    const subject = subjects[0];
    let isOwner = false;

    if (req.user.UserID === subject.OwnerID) {
      isOwner = true;
    }

    const oID = subject.OwnerID;
    const students = await getStudentsInSubject(req.params.subjectID, oID);
    const sID = req.params.subjectID;

    res.status(200).render('studentView', { msg: '', students, user: req.user, subjectID: sID, isOwner });
  } catch (err) {
    res.status(500).render('error', { message: `View student fail ${err.message}`, user: req.user });
  }
});
router.get('/compose/:toUserID', authorize(['admin', 'teacher', 'student']), async (req, res) => {
  try {
    const toID = req.params.toUserID;
    const u = await getUser(toID);
    const userTo = u[0];

    res.status(200).render('compose', { userTo, user: req.user });
  } catch (e) {
    console.log(e);
    res.status(500).render('error', { message: `Compose unsuccessful: ${e.message}`, user: req.user });
  }
});

export default router;
