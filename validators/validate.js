import db from '../db/db.js';

export function checkEmptyFields(subject) {
  if (
    !subject.subjectID ||
    !subject.subjectName ||
    !subject.subjectClass ||
    !subject.numberCourses ||
    !subject.numberSeminars ||
    !subject.numberLabors
  ) {
    return false;
  }
  return true;
}

export function isNumberFormat(subject) {
  if (
    Number.isNaN(Number(subject.subjectClass)) ||
    Number.isNaN(Number(subject.numberCourses)) ||
    Number.isNaN(Number(subject.numberSeminars)) ||
    Number.isNaN(Number(subject.numberLabors)) ||
    Number.isNaN(Number(subject.subjectID))
  ) {
    return false;
  }
  return true;
}

export function numberGreaterThanZero(subject) {
  if (
    parseInt(subject.subjectClass, 10) < 0 ||
    parseInt(subject.numberCourses, 10) < 0 ||
    parseInt(subject.numberSeminars, 10) < 0 ||
    parseInt(subject.numberLabors, 10) < 0 ||
    parseInt(subject.subjectID, 10) < 0
  ) {
    return false;
  }
  return true;
}

export async function subjectIdExists(subjectID) {
  const [rows] = await db.pool.execute('SELECT * FROM subjects WHERE SubjectID = ?', [subjectID]);
  return rows.length > 0;
}

export async function isJoined(subjectID, userID) {
  const [rows] = await db.pool.execute('SELECT * FROM UsersInSubjects WHERE SubjectID = ? AND UserID = ?', [
    subjectID,
    userID,
  ]);
  return rows.length > 0;
}
