import db from './db.js';

export async function getAllStudentsNotInSubject() {
  const [rows] = await db.pool.execute(`
SELECT U.UserID,U.UserName,U.Role
FROM USERS AS U
LEFT JOIN UsersInSubjects AS US ON U.UserID = US.UserID
WHERE US.UserID IS NULL AND U.Role != 'admin'`);
  return rows;
}

export async function addStudentToSubject(subjectID, studentID) {
  await db.pool.execute(
    `
  INSERT INTO UsersInSubjects(UserID,SubjectID) VALUES (?,?)`,
    [studentID, subjectID],
  );
}

export async function getStudentsInSubject(subjectID, ownerID) {
  const [rows] = await db.pool.execute(
    `
SELECT U.UserID,U.UserName,U.Role
FROM USERS AS U
JOIN UsersInSubjects AS US ON U.UserID = US.UserID
WHERE US.SubjectID = ? AND U.UserID != ?`,
    [subjectID, ownerID],
  );
  return rows;
}
