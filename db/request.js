import db from './db.js';

export async function getMyRequests(userID) {
  const [rows] = await db.pool.execute(
    `SELECT R.Day,R.Hour,R.Status,U.UserName,S.SubjectName,R.Want
FROM Requests AS R
JOIN Users AS U ON R.TeacherID = U.UserID
JOIN Subjects AS S ON R.SubjectID = S.SubjectID
WHERE R.TeacherID = ?
ORDER BY R.Status ASC`,
    [userID],
  );
  return rows;
}

export async function getAllRequests() {
  const [rows] = await db.pool.execute(
    `SELECT R.Day,R.Hour,R.Status,U.UserName,S.SubjectName, R.RequestID,R.Want
FROM Requests AS R
JOIN Users AS U ON R.TeacherID = U.UserID
JOIN Subjects AS S ON R.SubjectID = S.SubjectID
WHERE R.Status = 'Pending'`,
  );
  return rows;
}

export async function getRequestByID(requestID) {
  const [rows] = await db.pool.execute(
    `SELECT R.Day,R.Hour,R.Status,U.UserName,S.SubjectName,R.Want
FROM Requests AS R
JOIN Users AS U ON R.TeacherID = U.UserID
JOIN Subjects AS S ON R.SubjectID = S.SubjectID
WHERE R.RequestID = ?`,
    [requestID],
  );
  return rows[0];
}

export async function addRequest(teacherID, subjectID, day, startTime, want) {
  await db.pool.execute('INSERT INTO Requests (TeacherID,SubjectID,Day,Hour,Status,Want) VALUES (?,?,?,?,?,?)', [
    teacherID,
    subjectID,
    day,
    startTime,
    'Pending',
    want,
  ]);
}

export async function acceptRequest(requestID) {
  await db.pool.execute('UPDATE Requests SET Status = ? WHERE RequestID = ?', ['Approved', requestID]);
}

export async function setWant(requestID, want) {
  await db.pool.execute('UPDATE Requests SET Want = ? WHERE RequestID = ?', [want, requestID]);
}

export async function rejectRequest(requestID) {
  await db.pool.execute('UPDATE Requests SET Status = ? WHERE RequestID = ?', ['Denied', requestID]);
}

export async function getApprovedRequestsOnDay(day) {
  const [rows] = await db.pool.execute(
    `SELECT R.Day,R.Hour,R.Status,U.UserName,S.SubjectName,R.Want
FROM Requests AS R
JOIN Users AS U ON R.TeacherID = U.UserID
JOIN Subjects AS S ON R.SubjectID = S.SubjectID
WHERE R.Day = ? AND R.Status = 'Approved'`,
    [day],
  );
  return rows;
}

export async function insertIntoTimetable(UserName, SubjectName, Day, Hour) {
  await db.pool.execute('INSERT INTO TimeTable (UserName,SubjectName,Day,Hour) VALUES (?,?,?,?)', [
    UserName,
    SubjectName,
    Day,
    Hour,
  ]);
}

export async function deleteFromTimetable(UserName, SubjectName, Day, Hour) {
  await db.pool.execute('DELETE FROM TimeTable WHERE UserName = ? AND SubjectName = ? AND Day = ? AND Hour = ?', [
    UserName,
    SubjectName,
    Day,
    Hour,
  ]);
}

export async function getTimetableDataForDay(day) {
  const [rows] = await db.pool.execute(
    `SELECT UserName,SubjectName,Day,Hour
FROM TimeTable
WHERE Day = ?`,
    [day],
  );
  return rows;
}
