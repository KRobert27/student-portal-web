import db from './db.js';

export async function addFileToSubject(subjectID, fileName) {
  await db.pool.execute('INSERT INTO Files(FileName,SubjectID) VALUES (?,?)', [fileName, subjectID]);
}

export async function getFiles(subjectID) {
  const [files] = await db.pool.execute('SELECT FileID, FileName, SubjectID FROM Files WHERE SubjectID = ?', [
    subjectID,
  ]);
  return files;
}

export async function deleteFile(fileID, subjectID) {
  await db.pool.execute('DELETE FROM Files WHERE FileID = ? AND SubjectID = ?', [fileID, subjectID]);
}
