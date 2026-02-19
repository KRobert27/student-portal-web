# Student Timetable Web App

University project for a Web Programming course. This application provides a small academic management system with authentication and role-based access, covering subjects, student enrollment, messaging, and timetable management.

## Features

- Login and logout with roles: admin, teacher, student
- Subject management and enrollment links
- Timetable views and requests workflow
- Messaging between users
- File uploads tied to subjects

## Tech Stack

- Node.js (ES modules)
- Express + EJS
- MySQL
- JWT, bcrypt, multer

## Requirements

- Node.js 18+ recommended
- MySQL server

## Setup

1. Clone the repository and navigate to the project directory:

	```bash
	git clone https://github.com/KRobert27/student-portal-web.git
	cd krim2255
	```

2. Install dependencies:

	```bash
	npm install
	```

3. Create a `.env` file in the project root:

	```env
	PORT=your_port
	DB_HOST=your_db_host
	DB_PORT=your_db_port
	# DB_NAME must match the database created by db/createTables.sql (default: timeTable)
	DB_NAME=your_db_name
	DB_USER=your_db_user
	DB_PASSWORD=your_password
	JWT_SECRET=your_secret
	```

4. Initialize the database:

	- Open MySQL Workbench (or any MySQL client).
	- Run the SQL file: `db/createTables.sql` (creates database `timeTable` by default).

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
├─ api/            # REST endpoints (JSON responses)
├─ db/             # Database access layer (MySQL pool + queries)
├─ middlewares/    # Express middleware (auth/session checks)
├─ public/         # Static assets (CSS, client-side JS)
├─ routes/         # Page routes (EJS render handlers)
├─ uploadDir/      # Uploaded files (created at runtime)
├─ validators/     # Request payload validation helpers
├─ views/          # Server-rendered EJS templates
├─ index.js        # Application entry point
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
