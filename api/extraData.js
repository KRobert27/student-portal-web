import express from 'express';
import { getSubjectExtraDetails } from '../db/subjects.js';

const router = express.Router();

router.get('/subjects/:subjectID/getExtraData', async (req, res) => {
  try {
    const subjectID = parseInt(req.params.subjectID, 10);
    const subject = await getSubjectExtraDetails(subjectID);
    res.status(200).json(subject[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
});

export default router;
