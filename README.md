# Student Timetable Web App

This is a university project for a web programming course. It is a Node.js + Express + EJS application for managing subjects, students, messages, and weekly timetables with role-based access.

## Features

- Login and logout with roles: admin, teacher, student
- Subject management and enrollment links
- Timetable views and requests workflow
- Messaging between users
- File uploads tied to subjects

## Tech Stack

### Backend
- **Runtime:** Node.js (ES modules)
- **Framework:** Express.js
- **Database:** MySQL (mysql2)
- **Authentication:** JWT, bcrypt
- **File Upload:** multer
- **Utilities:** body-parser, cookie-parser, morgan, dotenv

### Frontend
- **Template Engine:** EJS (server-rendered views)
- **Styling:** CSS
- **Client Scripts:** Vanilla JavaScript
- **HTTP Client:** Fetch API

## Requirements

- Node.js 18+ recommended
- MySQL server

## Setup

1. Install dependencies:

	```bash
	npm install
	```

2. Create a `.env` file in the project root:

	```env
	PORT=your_port
	DB_HOST=your_db_host
	DB_PORT=your_db_port
	DB_NAME=your_db_name
	DB_USER=your_db_user
	DB_PASSWORD=your_password
	JWT_SECRET=your_secret
	```

3. Initialize the database:

	- Open MySQL Workbench (or any MySQL client).
	- Run the SQL file: `db/createTables.sql`.

## Run

```bash
npm start
```

For development with auto-reload:

```bash
npm run watch
```

The app starts on `http://localhost:$PORT`.

## Demo Accounts

The seed SQL inserts demo users. Password hash is for password `asd`. Example usernames:

- admin
- teacher1, teacher2, teacher3
- student1, student2, student3, student4

## Project Structure

```
.
├─ api/            # JSON APIs for user and request actions
├─ db/             # DB connection and data access modules
├─ middlewares/    # Auth and request middleware
├─ public/         # Static assets (CSS, JS, lab pages)
├─ routes/         # Express route handlers (pages)
├─ uploadDir/      # File uploads (created at runtime)
├─ validators/     # Input validation helpers
├─ views/          # EJS templates
├─ index.js        # App entry point
└─ package.json
```

## Scripts

- `npm start` - start the server
- `npm run watch` - start with nodemon

## Notes

- Make sure the MySQL connection settings in `.env` match your local server.
- Uploaded files are stored in `uploadDir/` and served from `/uploadDir`.
- JWT tokens are issued on login and stored in cookies.
- Passwords are hashed with bcrypt before storage.
- Authorization is checked via JWT middleware on all protected routes.

## Development

- Code is linted with ESLint (airbnb config).
- Formatted with Prettier.
- HTML validated with html-validate.

See `.eslintrc.yml`, `.prettierrc.yml`, and `.htmlvalidateignore` for configurations.
