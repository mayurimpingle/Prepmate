# PrepMate – Interview Preparation Platform

PrepMate is a MERN-stack web application designed to help students and fresh graduates prepare for technical interviews through role-based quizzes and practice questions.

## Features

- User registration and login
- Secure authentication using JWT
- Role-based interview preparation
- Multiple-choice technical questions
- Instant answer checking
- Explanations for correct answers
- Quiz scores and results
- Dashboard to track practice performance
- Recent practice history
- MongoDB database integration

## Available Practice Roles

- Python Developer
- Java Developer
- Data Analyst
- SQL Developer
- Frontend Developer
- Software Tester
- Data Engineer
- Power BI Developer

## Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS
- Vite

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication**
- JSON Web Tokens (JWT)
- bcryptjs

## Project Structure

```text
Prepmate/
├── client/
│   └── src/
│       └── App.jsx
├── server/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── app.js
│   ├── server.js
│   └── seedQuestions.js
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/mayurimpingle/Prepmate.git
cd Prepmate
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the `server` folder.

Add your own configuration:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the backend

From the `server` folder:

```bash
npm run dev
```

### 6. Start the frontend

From the `client` folder:

```bash
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Future Improvements

- Add more interview questions
- Add difficulty-based quizzes
- Improve performance analytics
- Add topic-wise progress tracking
- Add more technical interview categories

## Author

Developed as a learning project to improve technical interview preparation for students and fresh graduates.
Git Tree

Chat

Functions

Tasks

Graph
18

Analyze Express backend code
Prepmate
asks first
OpenRouter · free






The start of this conversation is not shown (2,758 earlier entries).
Show all
, cors, and loads .env via dotenv` (same as before).

Creates the app = express() instance.
Applies the middleware: cors() and express.json().
Defines the same two routes as before:
GET / → sends "Welcome to PrepMate Backend!"
GET /api/health → sends { "success": true, "message": "PrepMate API is working!" }
Exports the app with module.exports = app; so other files (like server.js, or tests) can import it without starting a server.
server.js (modified)
This file is now only the entry point:

Imports the app: const app = require('./app');
Reads the port from process.env.PORT || 5000 (unchanged behavior).
Calls app.listen(PORT, ...) with the same log message.
It no longer contains any route definitions or middleware — all of that lives in app.js.
Behavior preserved
The endpoints and responses are identical:
GET / → text "Welcome to PrepMate Backend!"
GET /api/health → JSON { "success": true, "message": "PrepMate API is working!" }
The server still starts on port 5000 by default (or the port set in .env).
No new dependencies were added.
Quick checklist
To run it: cd server && node server.js (or npm start if you add a start script later).
To test the app without starting a server: require('./app') and call it with a tool like Supertest.
If you want, I can also add a routes/ folder and split the routes into separate files next, but as requested I kept it minimal: one app.js and one server.js.

6m 12s · 62k tokens · 4 tools
Saved 3 notes to Code-Zero's diary from this chat.
Jump to bottom
Ask about this repo…  (Enter to send, Shift+Enter for a new line, / for commands)
Auto
AI Provider

OpenRouter
Model

Auto (free)
Agent

Code-Zero
Send
Analyze Express backend code

Explore my existing Prepmate pr…

## Application Screenshots

### 1. Home Page
![PrepMate Home Page](screenshots/home.png)

### 2. Login / Registration
![PrepMate Login](screenshots/login.png)

### 3. Dashboard
![PrepMate Dashboard](screenshots/dashboard.png)

### 4. Quiz result
![PrepMate Quiz result](screenshots/result.png)