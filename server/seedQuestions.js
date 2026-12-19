require('dotenv').config()

const mongoose = require('mongoose')
const Question = require('./models/Question')

const questions = [
  // Python Developer
  {
    role: 'Python Developer',
    topic: 'Python Basics',
    question: 'Which keyword is used to define a function in Python?',
    options: ['func', 'def', 'function', 'define'],
    correctAnswer: 'def',
    explanation: 'The def keyword is used to define a function in Python.',
    difficulty: 'Easy'
  },
  {
    role: 'Python Developer',
    topic: 'Data Types',
    question: 'Which data type stores True or False?',
    options: ['String', 'Integer', 'Boolean', 'List'],
    correctAnswer: 'Boolean',
    explanation: 'Boolean values represent True or False.',
    difficulty: 'Easy'
  },

  // Java Developer
  {
    role: 'Java Developer',
    topic: 'Java Basics',
    question: 'Which keyword is used to create a class in Java?',
    options: ['class', 'define', 'struct', 'object'],
    correctAnswer: 'class',
    explanation: 'The class keyword is used to declare a class in Java.',
    difficulty: 'Easy'
  },
  {
    role: 'Java Developer',
    topic: 'Java Basics',
    question: 'Which method is the entry point of a standard Java application?',
    options: ['start()', 'run()', 'main()', 'execute()'],
    correctAnswer: 'main()',
    explanation: 'The main method is the standard entry point of a Java application.',
    difficulty: 'Easy'
  },
    // SQL Developer
  {
    role: 'SQL Developer',
    topic: 'SQL Basics',
    question: 'Which SQL command is used to retrieve records from a table?',
    options: ['INSERT', 'SELECT', 'UPDATE', 'DELETE'],
    correctAnswer: 'SELECT',
    explanation: 'SELECT is used to retrieve records from a database table.',
    difficulty: 'Easy'
  },
  {
    role: 'SQL Developer',
    topic: 'SQL Commands',
    question: 'Which SQL clause is used to filter records?',
    options: ['ORDER BY', 'GROUP BY', 'WHERE', 'JOIN'],
    correctAnswer: 'WHERE',
    explanation: 'WHERE filters records based on a specified condition.',
    difficulty: 'Easy'
  },
    // Frontend Developer
  {
    role: 'Frontend Developer',
    topic: 'HTML',
    question: 'What does HTML stand for?',
    options: [
      'Hyper Text Markup Language',
      'High Text Machine Language',
      'Hyper Tool Multi Language',
      'Home Text Markup Language'
    ],
    correctAnswer: 'Hyper Text Markup Language',
    explanation: 'HTML stands for Hyper Text Markup Language and structures web pages.',
    difficulty: 'Easy'
  },
  {
    role: 'Frontend Developer',
    topic: 'CSS',
    question: 'Which CSS property changes the text color?',
    options: ['font-style', 'color', 'background', 'text-size'],
    correctAnswer: 'color',
    explanation: 'The color property sets the text color of an element.',
    difficulty: 'Easy'
  },
  // Data Analyst
  {
    role: 'Data Analyst',
    topic: 'SQL',
    question: 'Which SQL command is used to retrieve data?',
    options: ['INSERT', 'SELECT', 'UPDATE', 'DELETE'],
    correctAnswer: 'SELECT',
    explanation: 'SELECT retrieves data from database tables.',
    difficulty: 'Easy'
  },
  {
    role: 'Data Analyst',
    topic: 'Power BI',
    question: 'What is Power BI mainly used for?',
    options: [
      'Writing mobile apps',
      'Creating data visualizations',
      'Editing videos',
      'Managing operating systems'
    ],
    correctAnswer: 'Creating data visualizations',
    explanation: 'Power BI is used to analyze data and create reports and visualizations.',
    difficulty: 'Easy'
  }
]

const seedQuestions = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI)

    for (const question of questions) {
      await Question.updateOne(
        {
          role: question.role,
          question: question.question
        },
        {
          $setOnInsert: question
        },
        { upsert: true }
      )
    }

    console.log('Sample questions added successfully!')
    console.log(`Total sample questions: ${questions.length}`)
  } catch (error) {
    console.error('Error adding questions:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

seedQuestions()