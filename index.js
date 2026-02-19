import express from 'express';
import { join } from 'path';
import bodyParser from 'body-parser';
import cookieParser from 'cookie-parser';
import { existsSync, mkdir } from 'fs';
import dotenv from 'dotenv';
import subjectsRouter from './routes/subjectRoute.js';
import mainRouter from './routes/mainRoute.js';
import deleteFileRouter from './api/deleteFileRoute.js';
import extraDataRouter from './api/extraData.js';
import loginRouter from './routes/loginRoute.js';
import logoutRouter from './routes/logoutRoute.js';
import studentRouter from './routes/studentRoute.js';
import addUserRouter from './api/addUserRoute.js';
import deleteUserRouter from './api/deleteUserRoute.js';
import inboxRouter from './routes/messageRoute.js';
import timeTableRouter from './routes/timeTableRoute.js';
import handleRequestRouter from './api/handleRequestRoute.js';

import { checkAuth } from './middlewares/middleware.js';

dotenv.config();

const app = express();

app.use(express.static(join(process.cwd(), 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());

app.use('/uploadDir', express.static(join(process.cwd(), 'uploadDir')));

app.set('view engine', 'ejs');
app.set('views', join(process.cwd(), 'views'));

const uploadDir = join(process.cwd(), 'uploadDir');

if (!existsSync(uploadDir)) {
  mkdir(uploadDir, (err) => {
    if (err) {
      console.log(err);
    }
  });
}
app.use(checkAuth);

app.use(loginRouter);
app.use(logoutRouter);

app.use('/', mainRouter);
app.use('/subjects', subjectsRouter);
app.use(deleteFileRouter);
app.use(extraDataRouter);
app.use(studentRouter);
app.use(addUserRouter);
app.use(deleteUserRouter);
app.use(inboxRouter);
app.use(timeTableRouter);
app.use(handleRequestRouter);

const { PORT } = process.env;
console.log(`Starting server on port ${PORT}...`);
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
