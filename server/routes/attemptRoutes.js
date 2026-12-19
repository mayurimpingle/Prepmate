
const express = require('express')
const Attempt = require('../models/Attempt')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

// Save quiz performance
router.post('/', authMiddleware, async (req, res) => {
  try {
    const {
      role,
      totalQuestions,
      answeredQuestions,
      correctAnswers,
      weakTopics
    } = req.body

    if (
      !role ||
      !Number.isInteger(totalQuestions) ||
      !Number.isInteger(answeredQuestions) ||
      !Number.isInteger(correctAnswers) ||
      totalQuestions <= 0 ||
      answeredQuestions < 0 ||
      answeredQuestions > totalQuestions ||
      correctAnswers < 0 ||
      correctAnswers > answeredQuestions ||
      !Array.isArray(weakTopics)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid quiz performance data.'
      })
    }

    const percentage = Math.round(
      (correctAnswers / answeredQuestions) * 100
    )

    const attempt = await Attempt.create({
      user: req.userId,
      role,
      totalQuestions,
      answeredQuestions,
      correctAnswers,
      percentage: answeredQuestions > 0 ? percentage : 0,
      weakTopics
    })

    res.status(201).json({
      success: true,
      message: 'Quiz performance saved successfully!',
      attempt
    })

  } catch (error) {
    console.error('Attempt save error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to save quiz performance.'
    })
  }
})

// Get logged-in user's quiz history
router.get('/my', authMiddleware, async (req, res) => {
  try {
    const attempts = await Attempt.find({
      user: req.userId
    }).sort({ createdAt: -1 })

    res.json({
      success: true,
      count: attempts.length,
      attempts
    })

  } catch (error) {
    console.error('Attempt history error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to fetch quiz history.'
    })
  }
})

module.exports = router
