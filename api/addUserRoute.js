import express from 'express';
import { getSubject } from '../db/subjects.js';
import { addStudentToSubject } from '../db/student.js';
import { authorize } from '../middlewares/middleware.js';

const router = express.Router();

router.post('/students/:subjectID/add/:studentID', authorize(['admin', 'teacher']), async (req, res) => {
  try {
    const subjectID = parseInt(req.params.subjectID, 10);
    const studentID = parseInt(req.params.studentID, 10);

    const subjects = await getSubject(subjectID);
    const subject = subjects[0];

    if (req.user.UserID !== subject.OwnerID && req.user.Role !== 'admin') {
      res.status(403).json({ success: false });
      return;
    }

    await addStudentToSubject(subjectID, studentID);
    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

export default router;
