import db from './db.js';

export async function getAllUsers() {
  const [rows] = await db.pool.execute('SELECT * FROM users');
  return rows;
}

export async function getAllTechers() {
  const [rows] = await db.pool.execute('SELECT * FROM users WHERE Role = "teacher"');
  return rows;
}

export async function getUser(userID) {
  const [rows] = await db.pool.execute('SELECT * FROM Users WHERE UserID = ?', [userID]);
  return rows;
}

export async function addUserToSubject(subjectID, userID) {
  await db.pool.execute('INSERT INTO UsersInSubjects(UserID,SubjectID) VALUES (?,?)', [userID, subjectID]);
}

export async function removeUserFromSubject(subjectID, userID) {
  await db.pool.execute('DELETE FROM UsersInSubjects WHERE UserID = ? AND SubjectID = ?', [userID, subjectID]);
}

export async function getUserByUserName(username) {
  const [rows] = await db.pool.execute('SELECT * FROM Users WHERE UserName = ?', [username]);
  return rows[0];
}
export async function addUser(username, password) {
  await db.pool.execute('INSERT INTO Users(UserName,Password) VALUES (?,?)', [username, password]);
}

export async function getRoleByUserName(username) {
  const [rows] = await db.pool.execute('SELECT Role FROM Users WHERE UserName = ?', [username]);
  return rows;
}
