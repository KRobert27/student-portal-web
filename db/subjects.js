import db from './db.js';

export async function getAllSubjects() {
  const [rows] = await db.pool.execute('SELECT * FROM subjects');
  return rows;
}

export async function getSubject(subjectID) {
  const [rows] = await db.pool.execute('SELECT * FROM subjects WHERE SubjectID = ?', [subjectID]);
  return rows;
}

export async function addSubject(subjectID, subjectName, subjectClass, courses, seminars, labors, ownerID) {
  await db.pool.execute(
    'INSERT INTO Subjects (SubjectID,SubjectName,SubjectClass,Courses,Seminars,Labors,OwnerID) VALUES (?,?,?,?,?,?,?)',
    [subjectID, subjectName, subjectClass, courses, seminars, labors, ownerID],
  );
}

export async function getSubjectExtraDetails(subjectID) {
  const [rows] = await db.pool.execute('SELECT Courses,Seminars,Labors FROM subjects WHERE SubjectID = ?', [subjectID]);
  return rows;
}

export async function getOwnSubjects(ID) {
  const [rows] = await db.pool.execute(
    `SELECT S.SubjectID,S.SubjectName, S.SubjectClass
FROM Users AS U 
JOIN UsersInSubjects AS US ON U.UserID = US.UserID
JOIN Subjects AS S ON US.SubjectID = S.SubjectID
WHERE US.UserID = (?)`,
    [ID],
  );
  return rows;
}
