import express from 'express';
import fs from 'fs';
import { join } from 'path';
import { deleteFile } from '../db/files.js';
import { getSubject } from '../db/subjects.js';
import { authorize } from '../middlewares/middleware.js';

const router = express.Router();

router.delete('/subjects/:subjectID/delete/:fileID', authorize(['admin', 'teacher']), async (req, res) => {
  try {
    const subjectID = parseInt(req.params.subjectID, 10);
    const fileID = parseInt(req.params.fileID, 10);
    const { filename } = req.body;

    const subjects = await getSubject(subjectID);
    const subject = subjects[0];

    if (req.user.UserID !== subject.OwnerID && req.user.Role !== 'admin') {
      res.status(403).json({ success: false });
      return;
    }

    await deleteFile(fileID, subjectID);

    fs.unlink(join(process.cwd(), 'uploadDir', filename), (err) => {
      if (err) {
        console.error(err);
        res.status(500).json({ success: false });
      } else {
        res.status(200).json({ success: true });
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

export default router;
