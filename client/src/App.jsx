
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api'

const roles = [
  {
    name: 'Python Developer',
    description: 'Practice Python programming and interview questions.',
    icon: '🐍'
  },
  {
    name: 'Java Developer',
    description: 'Learn Java, OOP concepts and coding questions.',
    icon: '☕'
  },
  {
    name: 'Data Analyst',
    description: 'Prepare SQL, Excel, Python and analytics questions.',
    icon: '📊'
  },
  {
    name: 'SQL Developer',
    description: 'Master SQL queries, joins and databases.',
    icon: '🗄️'
  },
  {
    name: 'Frontend Developer',
    description: 'Learn HTML, CSS, JavaScript and React.',
    icon: '💻'
  },
  {
    name: 'Software Tester',
    description: 'Practice software testing and quality assurance.',
    icon: '🧪'
  },
  {
    name: 'Data Engineer',
    description: 'Explore Python, ETL and data pipelines.',
    icon: '⚙️'
  },
  {
    name: 'Power BI Developer',
    description: 'Learn Power BI, DAX and data visualization.',
    icon: '📈'
  }
]


function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('prepmateTheme') || 'light'
  )

  const [serverStatus, setServerStatus] = useState('Checking...')
  const [page, setPage] = useState('home')
  const [selectedRole, setSelectedRole] = useState('')
  const [questions, setQuestions] = useState([])
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [answerFeedback, setAnswerFeedback] = useState(null)
  const [score, setScore] = useState(0)
  const [answeredCount, setAnsweredCount] = useState(0)
  const [quizHistory, setQuizHistory] = useState([])

const [historyLoading, setHistoryLoading] = useState(false)



  const [loadingQuestions, setLoadingQuestions] = useState(false)
  const [isChecking, setIsChecking] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Authentication states
  const [authMode, setAuthMode] = useState('login')
  const [user, setUser] = useState(null)
  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authMessage, setAuthMessage] = useState('')
  const [authLoading, setAuthLoading] = useState(false)

  useEffect(() => {
  async function fetchQuizHistory() {
    if (page !== 'dashboard' || !user) return

    const token = localStorage.getItem('prepmateToken')

    if (!token) return

    setHistoryLoading(true)

    try {
      const response = await fetch(`${API_URL}/attempts/my`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to load quiz history')
      }

      setQuizHistory(data.attempts || [])

    } catch (error) {
      console.error('History loading failed:', error)
    } finally {
      setHistoryLoading(false)
    }
  }

  fetchQuizHistory()
}, [page, user])
  // Restore user login when the page refreshes
  useEffect(() => {
    async function restoreLogin() {
      const token = localStorage.getItem('prepmateToken')

      if (!token) return

      try {
        const response = await fetch(`${API_URL}/auth/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const data = await response.json()

        if (!response.ok || !data.success) {
          localStorage.removeItem('prepmateToken')
          setUser(null)
          return
        }

        setUser(data.user)

      } catch (error) {
        console.error('Login restoration failed:', error)
      }
    }

    restoreLogin()
  }, [])


  // Save theme preference
  useEffect(() => {
    localStorage.setItem('prepmateTheme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme(previous => previous === 'light' ? 'dark' : 'light')
  }

  // Check backend connection
  useEffect(() => {
    fetch(`${API_URL}/health`)
      .then(response => {
        if (!response.ok) {
          throw new Error('Backend connection failed')
        }
        return response.json()
      })
      .then(data => setServerStatus(data.message))
      .catch(error => {
        console.error(error)
        setServerStatus('Backend connection failed')
      })
  }, [])

  const currentQuestion = questions[questionIndex]

  // Login and Registration
  async function handleAuth(event) {
    event.preventDefault()
    setAuthMessage('')
    setAuthLoading(true)

    try {
      const endpoint = authMode === 'register' ? 'register' : 'login'

      const body = authMode === 'register'
        ? {
            name: authName,
            email: authEmail,
            password: authPassword
          }
        : {
            email: authEmail,
            password: authPassword
          }

      const response = await fetch(`${API_URL}/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body)
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Authentication failed')
      }

      localStorage.setItem('prepmateToken', data.token)
      setUser(data.user)

      setAuthName('')
      setAuthEmail('')
      setAuthPassword('')
      setAuthMessage('Welcome to PrepMate!')
      setPage('home')

    } catch (error) {
      setAuthMessage(error.message || 'Something went wrong')
    } finally {
      setAuthLoading(false)
    }
  }

  // Logout
  function handleLogout() {
    localStorage.removeItem('prepmateToken')
    setUser(null)
    setPage('home')
  }

  // Fetch questions
  async function openRole(roleName) {
    setSelectedRole(roleName)
    setQuestions([])
    setQuestionIndex(0)
    setSelectedAnswer('')
    setShowResult(false)
    setAnswerFeedback(null)
    setScore(0)
    setAnsweredCount(0)
    setErrorMessage('')
    setLoadingQuestions(true)
    setPage('practice')

    try {
      const response = await fetch(
        `${API_URL}/questions/${encodeURIComponent(roleName)}`
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to load questions')
      }

      setQuestions(data.questions)

      if (data.questions.length === 0) {
        setErrorMessage('No questions are available for this role yet.')
      }

    } catch (error) {
      console.error(error)
      setErrorMessage(error.message || 'Unable to load questions.')
    } finally {
      setLoadingQuestions(false)
    }
  }

  // Check answer
  async function checkAnswer() {
    if (!selectedAnswer) {
      alert('Please select an answer first.')
      return
    }

    if (!currentQuestion || isChecking) return

    setIsChecking(true)

    try {
      const response = await fetch(
        `${API_URL}/questions/${currentQuestion._id}/answer`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ selectedAnswer })
        }
      )

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to check answer')
      }

      setAnswerFeedback(data)

      if (data.isCorrect) {
        setScore(previous => previous + 1)
      }

      setAnsweredCount(previous => previous + 1)
      setShowResult(true)

    } catch (error) {
      console.error(error)
      alert(error.message || 'Unable to check your answer.')
    } finally {
      setIsChecking(false)
    }
  }

  // Next question
 

async function nextQuestion() {
  if (questionIndex < questions.length - 1) {
    setQuestionIndex(previous => previous + 1)
    setSelectedAnswer('')
    setShowResult(false)
    setAnswerFeedback(null)
    return
  }

  const token = localStorage.getItem('prepmateToken')

  if (token) {
    try {
      const response = await fetch(`${API_URL}/attempts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          role: selectedRole,
          totalQuestions: questions.length,
          answeredQuestions: answeredCount,
          correctAnswers: score,
          weakTopics: []
        })
      })

      const data = await response.json()

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to save quiz history')
      }

      console.log('Quiz history saved successfully!')
    } catch (error) {
      console.error('Quiz history saving failed:', error)
      setErrorMessage('Quiz completed, but history could not be saved.')
    }
  }

  setQuizHistory(previous => [
    {
      role: selectedRole,
      score,
      total: answeredCount,
      percentage: answeredCount > 0
        ? Math.round((score / answeredCount) * 100)
        : 0,
      date: new Date().toLocaleDateString()
    },
    ...previous
  ])

  setPage('result')
}

  // Restart quiz
  function restartPractice() {
    setQuestionIndex(0)
    setSelectedAnswer('')
    setShowResult(false)
    setAnswerFeedback(null)
    setScore(0)
    setAnsweredCount(0)
    setPage('practice')
  }

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2 onClick={() => setPage('home')}>
          PrepMate<span>.</span>
        </h2>

        <div className="nav-links">
          <button
  className="login-btn"
 onClick={() => {
  console.log('Dashboard clicked')
  setPage('dashboard')
}}
>
  Dashboard
</button>
          <button
            className="theme-btn"
            onClick={toggleTheme}
            title="Change theme"
          >
            {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
          </button>

          {user ? (
            <>
              <span>Welcome, {user.name}</span>
              <button className="login-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button
              className="login-btn"
              onClick={() => {
                setAuthMode('login')
                setAuthMessage('')
                setPage('auth')
              }}
            >
              Login / Register
            </button>
          )}

          <button
            className="login-btn"
            onClick={() => setPage('roles')}
          >
            Get Started
          </button>
        </div>
      </nav>

      {/* Authentication Page */}
      {page === 'auth' && (
        <main className="auth-section">
          <div className="auth-card">

            <p className="tagline">WELCOME TO PREPMATE</p>

            <h1>
              {authMode === 'register'
                ? 'Create Account'
                : 'Welcome Back'}
            </h1>

            <p>
              {authMode === 'register'
                ? 'Join PrepMate and start preparing.'
                : 'Login to continue your preparation.'}
            </p>

            <form onSubmit={handleAuth}>

              {authMode === 'register' && (
                <input
                  type="text"
                  placeholder="Your Name"
                  value={authName}
                  onChange={e => setAuthName(e.target.value)}
                  required
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                value={authEmail}
                onChange={e => setAuthEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password (minimum 8 characters)"
                value={authPassword}
                onChange={e => setAuthPassword(e.target.value)}
                required
                minLength={8}
              />

              <button type="submit" disabled={authLoading}>
                {authLoading
                  ? 'Please wait...'
                  : authMode === 'register'
                    ? 'Register'
                    : 'Login'}
              </button>
            </form>

            {authMessage && <p>{authMessage}</p>}

            <p>
              {authMode === 'register'
                ? 'Already have an account?'
                : "Don't have an account?"}

              <button
                onClick={() => {
                  setAuthMode(
                    authMode === 'register' ? 'login' : 'register'
                  )
                  setAuthMessage('')
                }}
              >
                {authMode === 'register' ? 'Login' : 'Register'}
              </button>
            </p>

            <button onClick={() => setPage('home')}>
              Back to Home
            </button>

          </div>
        </main>
      )}
      {/* Dashboard Page */}
{page === 'dashboard' && (
  <main className="roles-section">

    <p className="tagline">YOUR PERSONAL DASHBOARD</p>

    <h1>
      Welcome, {user?.name || 'Learner'}! 👋
    </h1>

    <p className="description">
      Track your interview preparation journey.
    </p>

    <div className="role-grid">

      <div className="role-card">
        <div className="role-icon">📝</div>
        <h2>{quizHistory.reduce((sum, quiz) => sum + quiz.answeredQuestions, 0)}</h2>
        <p>Total Questions Attempted</p>
      </div>

      <div className="role-card">
        <div className="role-icon">✅</div>
        <h2>{quizHistory.reduce((sum, quiz) => sum + quiz.correctAnswers, 0)}</h2>
        <p>Correct Answers</p>
      </div>

      <div className="role-card">
        <div className="role-icon">📊</div>
        <h2>
          {quizHistory.reduce((sum, quiz) => sum + quiz.answeredQuestions, 0) > 0
            ? Math.round(
                quizHistory.reduce((sum, quiz) => sum + quiz.correctAnswers, 0) /
                quizHistory.reduce((sum, quiz) => sum + quiz.answeredQuestions, 0) * 100
              )
            : 0}%
        </h2>
        <p>Overall Accuracy</p>
        <div className="progress-bar">
  <div
    className="progress-fill"
    style={{
      width: `${
        quizHistory.reduce((sum, quiz) => sum + quiz.answeredQuestions, 0) > 0
          ? Math.round(
              quizHistory.reduce((sum, quiz) => sum + quiz.correctAnswers, 0) /
              quizHistory.reduce((sum, quiz) => sum + quiz.answeredQuestions, 0) * 100
            )
          : 0
      }%`
    }}
  />
</div>
      </div>

    </div>

    <h2>Choose Your Practice Role</h2>

    <div className="role-grid">
      {roles.map(role => (
        <div className="role-card" key={role.name}>

          <div className="role-icon">{role.icon}</div>

          <h2>{role.name}</h2>

          <p>{role.description}</p>

          <button
            className="start-btn"
            onClick={() => openRole(role.name)}
          >
            Start Practice →
          </button>

        </div>
      ))}
    </div>

    <h2>Recent Practice History</h2>

    {quizHistory.length === 0 ? (
      <div className="question-card">
        <p>No practice history yet.</p>
        <p>Complete your first quiz to see your progress here!</p>
      </div>
    ) : (
      <div className="role-grid">
        {quizHistory.map((quiz, index) => (
          <div className="role-card" key={index}>
            <h2>{quiz.role}</h2>
            <p>Score: {quiz.score} / {quiz.total}</p>
            <p>Accuracy: {quiz.percentage}%</p>
            <p>Date: {quiz.date}</p>
          </div>
        ))}
      </div>
    )}

    <button
      className="back-btn"
      onClick={() => setPage('home')}
    >
      ← Back to Home
    </button>

  </main>
)}
      {/* Home Page */}
      
      {page === 'home' && (
        <main className="hero">
          <div className="hero-content">

            <p className="tagline">
              YOUR INTERVIEW JOURNEY STARTS HERE
            </p>

            <h1>
              Prepare smarter.
              <br />
              Interview better.
            </h1>

            <p>Server Status: {serverStatus}</p>

            <p className="description">
              Practice interview questions, discover your weak topics,
              and track your progress — all in one place.
            </p>

            <button
              className="start-btn"
              onClick={() => setPage('roles')}
            >
              Start Preparing →
            </button>

            <p className="small-text">
              Built for students and fresh graduates.
            </p>

          </div>
        </main>
      )}

      {/* Role Selection */}
      {page === 'roles' && (
        <main className="roles-section">

          <p className="tagline">CHOOSE YOUR LEARNING PATH</p>

          <h1>What do you want to prepare for?</h1>

          <p className="description">
            Select a role to explore interview questions and practice.
          </p>

          <div className="role-grid">

            {roles.map(role => (
              <div className="role-card" key={role.name}>

                <div className="role-icon">{role.icon}</div>

                <h2>{role.name}</h2>

                <p>{role.description}</p>

                <button
                  className="start-btn"
                  onClick={() => openRole(role.name)}
                >
                  Explore Questions →
                </button>

              </div>
            ))}

          </div>

          <button
            className="back-btn"
            onClick={() => setPage('home')}
          >
            ← Back to Home
          </button>

        </main>
      )}

      {/* Practice Page */}
      {page === 'practice' && (
        <main className="practice-section">

          <p className="tagline">
            {selectedRole.toUpperCase()} PRACTICE
          </p>

          {loadingQuestions ? (
            <div className="question-card">
              <h2>Loading questions...</h2>
              <p>Please wait while we fetch questions from MongoDB.</p>
            </div>
          ) : errorMessage ? (
            <div className="question-card">
              <h2>Unable to load questions</h2>
              <p>{errorMessage}</p>

              <button
                className="start-btn"
                onClick={() => openRole(selectedRole)}
              >
                Try Again
              </button>
            </div>
          ) : currentQuestion ? (
            <>
              <h1>
                Question {questionIndex + 1} of {questions.length}
              </h1>

              <div className="question-card">

                <h2>{currentQuestion.question}</h2>

                <div className="options-list">
                  {currentQuestion.options.map(option => (
                    <button
                      key={option}
                      className={`option-btn ${
                        selectedAnswer === option ? 'selected' : ''
                      }`}
                      onClick={() => {
                        if (!showResult) setSelectedAnswer(option)
                      }}
                      disabled={showResult}
                    >
                      {option}
                    </button>
                  ))}
                </div>

                {showResult && answerFeedback && (
                  <div className="answer-feedback">
                    <h3>
                      {answerFeedback.isCorrect
                        ? 'Correct answer!'
                        : 'Not quite. Keep learning!'}
                    </h3>

                    <p>
                      <strong>Correct answer:</strong>{' '}
                      {answerFeedback.correctAnswer}
                    </p>

                    <p>{answerFeedback.explanation}</p>
                  </div>
                )}

                {!showResult ? (
                  <button
                    className="start-btn"
                    onClick={checkAnswer}
                    disabled={isChecking}
                  >
                    {isChecking ? 'Checking...' : 'Submit Answer'}
                  </button>
                ) : (
                  <button
                    className="start-btn"
                    onClick={nextQuestion}
                  >
                    {questionIndex < questions.length - 1
                      ? 'Next Question →'
                      : 'Finish Practice'}
                  </button>
                )}

              </div>
            </>
          ) : null}

          <button
            className="back-btn"
            onClick={() => setPage('roles')}
          >
            ← Back to Roles
          </button>

        </main>
      )}

      {/* Result Page */}
      {page === 'result' && (
        <main className="practice-section">

          <p className="tagline">YOUR PRACTICE SUMMARY</p>

          <div className="question-card">

            <h1>Quiz Completed! 🎉</h1>

            <h2>Your Score: {score} / {answeredCount}</h2>

            <h2>
              Percentage: {
                answeredCount > 0
                  ? Math.round((score / answeredCount) * 100)
                  : 0
              }%
            </h2>

            <p>Correct answers: {score}</p>

            <p>Incorrect answers: {answeredCount - score}</p>

            <h3>
              {score === answeredCount
                ? 'Excellent work!'
                : score >= answeredCount / 2
                  ? 'Good effort! Keep practising.'
                  : 'Keep learning. You will improve!'}
            </h3>

            <button
              className="start-btn"
              onClick={restartPractice}
            >
              Try Again
            </button>

            <button
              className="back-btn"
              onClick={() => setPage('roles')}
            >
              Practice Another Role
            </button>

          </div>
        </main>
      )}

    </div>
  )
}

export default App
