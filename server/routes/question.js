
const express = require('express')
const Question = require('../models/Question')

const router = express.Router()

// Get questions by role
router.get('/:role', async (req, res) => {
  try {
    const role = decodeURIComponent(req.params.role)

    const questions = await Question.find({ role })
      .select('-correctAnswer -explanation')
      .sort({ createdAt: 1 })

    res.json({
      success: true,
      count: questions.length,
      questions
    })

  } catch (error) {
    console.error('Question fetch error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to fetch questions'
    })
  }
})

// Check selected answer
router.post('/:id/answer', async (req, res) => {
  try {
    const { selectedAnswer } = req.body

    const question = await Question.findById(req.params.id)

    if (!question) {
      return res.status(404).json({
        success: false,
        message: 'Question not found'
      })
    }

    const isCorrect = selectedAnswer === question.correctAnswer

    res.json({
      success: true,
      isCorrect,
      correctAnswer: question.correctAnswer,
      explanation: question.explanation
    })

  } catch (error) {
    console.error('Answer checking error:', error.message)

    res.status(500).json({
      success: false,
      message: 'Unable to check answer'
    })
  }
})

module.exports = router
