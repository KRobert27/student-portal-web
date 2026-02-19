import express from 'express';
import multer from 'multer';
import { getAllSubjects, getSubject } from '../db/subjects.js';
import { getAllUsers } from '../db/users.js';
import { addFileToSubject, getFiles } from '../db/files.js';
import { authorize } from '../middlewares/middleware.js';

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploadDir');
  },
  filename: (req, file, cb) => {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage });

router.get('/joinOrleave', authorize(['admin']), async (req, res) => {
  try {
    const [subjects, users] = await Promise.all([getAllSubjects(), getAllUsers()]);
    res.render('joinOrleave', { subjects, users, msg: '', user: req.user });
  } catch (error) {
    res.status(500).render('error', { message: `Selection unsuccessful: ${error.message}`, user: req.user });
  }
});

router.get('/', async (req, res) => {
  try {
    const subjects = await getAllSubjects();

    res.render('subjects', { subjects, user: req.user });
  } catch (error) {
    res.status(500).render('error', { message: `Selection unsuccessful: ${error.message}`, user: req.user });
  }
});

router.get('/:subjectID', async (req, res) => {
  try {
    const subjects = await getSubject(req.params.subjectID);
    const files = await getFiles(req.params.subjectID);
    const subject = subjects[0];

    let isOwner = false;
    if (req.user.UserID === subject.OwnerID) {
      isOwner = true;
    }

    res.render('subject', { subject, files, msg: '', user: req.user, isOwner });
  } catch (error) {
    res.status(500).render('error', { message: `Selection unsuccessful: ${error.message}`, user: req.user });
  }
});

router.post('/:subjectID/upload', authorize(['admin', 'teacher']), upload.array('file', 10), async (req, res) => {
  try {
    const { subjectID } = req.params;
    const upfiles = req.files;

    if (!upfiles.length) {
      const subjects = await getSubject(subjectID);
      const files = await getFiles(req.params.subjectID);
      const subject = subjects[0];
      res.render('subject', { subject, files, msg: 'No file(s) selected !', user: req.user });
      return;
    }
    const subjects = await getSubject(subjectID);
    const subject = subjects[0];

    if (subject.OwnerID !== req.user.UserID && req.user.Role !== 'admin') {
      res.status(403).render('error', { message: 'You are not the owner of this subject !', user: req.user });
      return;
    }

    await upfiles.forEach(async (file) => {
      await addFileToSubject(subjectID, file.originalname);
    });
    res.redirect(`/subjects/${subjectID}`);
  } catch (error) {
    res.status(500).render('error', { message: `Selection unsuccessful: ${error.message}`, user: req.user });
  }
});

export default router;
