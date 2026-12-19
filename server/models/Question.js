const mongoose = require('mongoose')

const questionSchema = new mongoose.Schema({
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
]  },
  topic: {
    type: String,
    required: true
  },
  question: {
    type: String,
    required: true
  },
  options: {
    type: [String],
    required: true,
    validate: {
      validator: options => options.length === 4,
      message: 'Each question must have exactly four options'
    }
  },
  correctAnswer: {
    type: String,
    required: true
  },
  explanation: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['Easy', 'Medium', 'Hard'],
    default: 'Easy'
  }
}, {
  timestamps: true
})

module.exports = mongoose.model('Question', questionSchema)