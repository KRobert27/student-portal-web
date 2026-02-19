import express from 'express';
import { getMessagesForUser, getMessageByID, replyMessage, getSentMessagesForUser } from '../db/message.js';
import { authorize } from '../middlewares/middleware.js';

const router = express.Router();

router.get('/inbox', authorize(['admin', 'teacher', 'student']), async (req, res) => {
  try {
    const messages = await getMessagesForUser(req.user.UserID);
    const sentMessages = await getSentMessagesForUser(req.user.UserID);

    res.status(200).render('inbox', { messages, sentMessages, user: req.user });
  } catch (e) {
    console.log(e);
    res.status(500).render('error', { message: `Inbox not found: ${e.message}`, user: req.user });
  }
});

router.get('/inbox/:messageID', authorize(['admin', 'teacher', 'student']), async (req, res) => {
  try {
    const message = await getMessageByID(req.params.messageID);
    res.status(200).render('message', { message, user: req.user });
  } catch (e) {
    console.log(e);
    res.status(500).render('error', { message: `Message not found: ${e.message}`, user: req.user });
  }
});

router.get('/reply/:messageID', authorize(['admin', 'teacher', 'student']), async (req, res) => {
  try {
    const message = await getMessageByID(req.params.messageID);
    res.status(200).render('reply', { message, user: req.user });
  } catch (e) {
    console.log(e);
    res.status(500).render('error', { message: `Reply unsuccessful: ${e.message}`, user: req.user });
  }
});

router.post(
  '/inbox/:toUserID/reply',
  express.urlencoded({ extended: true }),
  authorize(['admin', 'teacher', 'student']),
  async (req, res) => {
    try {
      const toID = req.params.toUserID;
      const content = req.body.replyContent;
      const myID = req.user.UserID;

      await replyMessage(myID, toID, content);
      res.status(200).redirect('/inbox');
    } catch (error) {
      console.error(error);
      res.status(500).render('error', { message: `Reply unsuccessful: ${error.message}`, user: req.user });
    }
  },
);

export default router;
