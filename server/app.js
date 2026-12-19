const express = require('express')
const cors = require('cors')
require('dotenv').config()

const authRoutes = require('./routes/auth')
const questionRoutes = require('./routes/question')
const attemptRoutes = require('./routes/attemptRoutes')
const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Authentication routes
app.use('/api/auth', authRoutes)
app.use('/api/questions', questionRoutes)
app.use('/api/attempts', attemptRoutes)
// Root API route
app.get('/', (req, res) => {
  res.send('Welcome to PrepMate Backend!')
})

// Health check API
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'PrepMate API is working!'
  })
})

module.exports = app