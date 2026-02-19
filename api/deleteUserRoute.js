import express from 'express';

import { removeUserFromSubject } from '../db/users.js';
import { getSubject } from '../db/subjects.js';
import { authorize } from '../middlewares/middleware.js';

const router = express.Router();

router.delete('/students/:subjectID/delete/:studentID', authorize(['admin', 'teacher']), async (req, res) => {
  try {
    const subjectID = parseInt(req.params.subjectID, 10);
    const studentID = parseInt(req.params.studentID, 10);

    const subjects = await getSubject(subjectID);
    const subject = subjects[0];

    if (req.user.UserID !== subject.OwnerID && req.user.Role !== 'admin') {
      res.status(403).json({ success: false });
      return;
    }

    await removeUserFromSubject(subjectID, studentID);

    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

export default router;
