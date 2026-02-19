import express from 'express';
import { addSubject, getAllSubjects, getOwnSubjects } from '../db/subjects.js';
import {
  checkEmptyFields,
  numberGreaterThanZero,
  isNumberFormat,
  subjectIdExists,
  isJoined,
} from '../validators/validate.js';
import { getAllUsers, addUserToSubject, removeUserFromSubject, getAllTechers } from '../db/users.js';
import { authorize } from '../middlewares/middleware.js';

const router = express.Router();

router.get('/addSubject', authorize(['admin']), async (req, res) => {
  const teachers = await getAllTechers();
  res.render('addSubject', { msg: '', user: req.user, teachers });
});

router.get('/joinOrleave', authorize(['admin']), async (req, res) => {
  try {
    const subjects = await getAllSubjects();
    const users = await getAllUsers();
    const msg = '';
    res.render('joinOrleave', { subjects, users, msg, user: req.user });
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

router.get('/mySubjects', async (req, res) => {
  try {
    const subjects = await getOwnSubjects(req.user.UserID);

    res.render('subjects', { subjects, user: req.user });
  } catch (error) {
    res.status(500).render('error', { message: `Selection unsuccessful: ${error.message}`, user: req.user });
  }
});

router.post('/addNewSubject', authorize(['admin']), express.urlencoded({ extended: true }), async (req, res) => {
  try {
    const { subjectID, subjectName, subjectClass, numberCourses, numberSeminars, numberLabors, teacherID } = req.body;
    if (!checkEmptyFields(req.body)) {
      res.render('addSubject', { msg: 'All fields are required !', user: req.user });
      return;
    }
    if (!isNumberFormat(req.body)) {
      res.render('addSubject', { msg: 'All fields must be numbers except for the subject name !', user: req.user });
      return;
    }
    if (!numberGreaterThanZero(req.body)) {
      res.render('addSubject', {
        msg: 'All fields must be greater than 0 except for the subject name !',
        user: req.user,
      });
      return;
    }

    if (await subjectIdExists(subjectID)) {
      res.render('addSubject', { msg: 'Subject ID already exists !', user: req.user });
      return;
    }

    const id = parseInt(subjectID, 10);
    const classs = parseInt(subjectClass, 10);
    const courses = parseInt(numberCourses, 10);
    const seminars = parseInt(numberSeminars, 10);
    const labors = parseInt(numberLabors, 10);
    const teacher = parseInt(teacherID, 10);

    if (!req.user) {
      res.status(401).redirect('/login');
      return;
    }

    await addSubject(id, subjectName, classs, courses, seminars, labors, teacher);

    const subjects = await getAllSubjects();
    await addUserToSubject(id, teacher);

    res.render('subjects', { subjects, msg: '', user: req.user });
  } catch (error) {
    res.status(500).render('error', { message: `Insertion unsuccessful: ${error.message}`, user: req.user });
  }
});

router.post('/joinOrleaveUser', authorize(['admin']), express.urlencoded({ extended: true }), async (req, res) => {
  try {
    const { subjectID, userID, method } = req.body;

    const SubjectID = parseInt(subjectID, 10);
    const UserID = parseInt(userID, 10);
    const subjects = await getAllSubjects();
    const users = await getAllUsers();

    if (method === 'Join') {
      if (await isJoined(SubjectID, UserID)) {
        res.render('joinOrleave', { subjects, users, msg: 'User is already in the Subject !', user: req.user });
        return;
      }
      await addUserToSubject(SubjectID, UserID);
      res.render('joinOrleave', { subjects, users, msg: 'User joined successfully !', user: req.user });
    } else if (method === 'Leave') {
      if (!(await isJoined(SubjectID, UserID))) {
        res.render('joinOrleave', { subjects, users, msg: 'User is not in the Subject !', user: req.user });
        return;
      }
      await removeUserFromSubject(SubjectID, UserID);
      res.render('joinOrleave', { subjects, users, msg: 'User left successfully !', user: req.user });
    } else {
      res.render('joinOrleave', { subjects, users, msg: 'Invalid method !', user: req.user });
    }
  } catch (error) {
    res.status(500).render('error', { message: `Operation unsuccessful: ${error.message}`, user: req.user });
  }
});
export default router;
