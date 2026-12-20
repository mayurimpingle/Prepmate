
const mongoose = require('mongoose')

const attemptSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    role: {
      type: String,
      required: true,
      enum: [
  'Python Developer',
  'Java Developer',
  'Data Analyst',
  'SQL Developer',
  'Frontend Developer',
  'Software Tester',
  'Data Engineer',
  'Power BI Developer'
]
    },

    totalQuestions: {
      type: Number,
      required: true
    },

    answeredQuestions: {
      type: Number,
      required: true
    },

    correctAnswers: {
      type: Number,
      required: true
    },

    percentage: {
      type: Number,
      required: true
    },

    weakTopics: {
      type: [String],
      default: []
    }
  },
  {
    timestamps: true
  }
)

module.exports = mongoose.model('Attempt', attemptSchema)
