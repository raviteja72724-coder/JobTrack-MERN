# JobTrack – Job Application Management System

JobTrack is a MERN-stack application designed to help users manage and track their job applications from submission through interviews and final decisions.

## Features

- User registration and login with JWT authentication
- Create, view, edit, and delete job applications
- Track application status: Applied, Interview, Selected, and Rejected
- Search applications by company or role
- Filter applications by status
- Dashboard summary cards and recent applications
- Server-side validation and centralized error handling
- Protected API routes
- MongoDB persistence

## Technology Stack

- **Frontend:** React, Vite, React Router, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Tokens (JWT), bcryptjs

## Project Structure

```text
JobTrack/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   └── services/
│   ├── package.json
│   └── .env.example
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   └── server.js
│   ├── package.json
│   └── .env.example
└── docs/
    ├── ARCHITECTURE.md
    ├── TESTING.md
    └── CODE0-ACTIVITY-LOG.md
```

## Prerequisites

- Node.js 18 or later
- npm
- A MongoDB database, either MongoDB Atlas or a local MongoDB instance

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/raviteja72724-coder/JobTrack-MERN.git
cd JobTrack-MERN
```

If you are working from the downloaded ZIP file, extract it and open the extracted `JobTrack` project folder in your code editor.

### 2. Configure the backend

Open a terminal in the project folder:

```bash
cd server
```

Create a `.env` file by copying `.env.example`.

On Windows Command Prompt:

```cmd
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Set the following environment variables in `server/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Replace the example values with your own database connection string and a strong, private JWT secret. Do not commit the `.env` file to GitHub.

### 3. Install backend dependencies and start the API

From the `server` directory:

```bash
npm install
npm run dev
```

The API is configured to run at:

```text
http://localhost:5000
```

The health-check endpoint is:

```text
http://localhost:5000/api/health
```

### 4. Configure and start the frontend

Open a second terminal in the project folder:

```bash
cd client
```

Create the frontend environment file.

On Windows Command Prompt:

```cmd
copy .env.example .env
```

On macOS/Linux:

```bash
cp .env.example .env
```

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, normally:

```text
http://localhost:5173
```

Keep both the backend and frontend terminals running while using the application.

## API Overview

All API endpoints are prefixed with `/api`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Log in |
| GET | `/auth/me` | Get the current authenticated user |
| GET | `/applications` | List the current user's applications |
| POST | `/applications` | Create an application |
| GET | `/applications/:id` | Get one application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |
| GET | `/health` | Check API health |

Protected endpoints require a bearer token in the request header:

```text
Authorization: Bearer <token>
```

## Validation and Error Handling

The API validates required fields, email format, application status, and date values. Centralized middleware handles application and database errors. User passwords are hashed before being stored. Application queries are scoped to the authenticated user.

## Testing

A manual API testing checklist is available in `docs/TESTING.md`.

**Testing status:** The project source has been prepared, but the application must be run with a configured MongoDB database and tested in the local environment before it can be described as fully verified. Automated backend tests are not included.

## Code0 Development Activity Log

The assessment requires evidence of actual use of the Code0 VS Code extension. Record 3–5 activities in `docs/CODE0-ACTIVITY-LOG.md`, including:

- The task or prompt given to Code0
- The files or code reviewed
- How the suggestion was independently checked
- The outcome and any changes made

Only document activities you personally performed. Do not report placeholder examples as completed work.

## Screenshots and Demo

Add genuine screenshots after running and testing the application. Suggested screenshots:

- Login or registration page
- Dashboard
- Add application form
- Application list with search or status filtering

No screenshots or live demo URL are included in this README yet.

## Known Limitations

- The application is an assessment project and has not been confirmed as production-ready.
- Password reset, email verification, OAuth, and an admin panel are not included.
- An automated test suite and production deployment configuration are not included.
- Before production use, add measures such as rate limiting, stronger security headers, audit logging, and production secrets management.

## Security Notes

- Never commit `.env` files or database credentials.
- Keep `JWT_SECRET` private and use a strong random value.
- Use `.env.example` only as a configuration template.
- Rotate any credential that is accidentally exposed.

## Author

**Ravi Teja Dondapati**

GitHub: [raviteja72724-coder](https://github.com/raviteja72724-coder)
