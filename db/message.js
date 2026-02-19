import db from './db.js';

export async function sendMessage(senderID, receiverID, content) {
  await db.pool.execute('INSERT INTO Messages(SenderID,ReceiverID,Content) VALUES (?,?,?)', [
    senderID,
    receiverID,
    content,
  ]);
}

export async function getMessagesForUser(userID) {
  const [messages] = await db.pool.execute(
    `SELECT U.UserName,M.Content,M.SentAt, M.MessageID,U.UserID
FROM Messages AS M 
JOIN Users AS U ON U.UserID = M.SenderID WHERE M.ReceiverID = ?
ORDER BY M.SentAt DESC`,
    [userID],
  );
  return messages;
}

export async function getMessageByID(messageID) {
  const [messages] = await db.pool.execute(
    `SELECT U.UserName,M.Content,M.SentAt,U.UserID,M.MessageID
FROM Messages AS M
JOIN Users AS U ON U.UserID = M.SenderID WHERE M.MessageID = ?`,
    [messageID],
  );
  return messages[0];
}

export async function getSentMessagesForUser(userID) {
  const [messages] = await db.pool.execute(
    `SELECT U.UserName,M.Content,M.SentAt, M.MessageID,U.UserID
FROM Messages AS M
JOIN Users AS U ON U.UserID = M.ReceiverID WHERE M.SenderID = ?
ORDER BY M.SentAt DESC`,
    [userID],
  );
  return messages;
}

export async function replyMessage(senderID, receiverID, content) {
  await db.pool.execute('INSERT INTO Messages(SenderID,ReceiverID,Content) VALUES (?,?,?)', [
    senderID,
    receiverID,
    content,
  ]);
}
