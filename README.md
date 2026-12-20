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