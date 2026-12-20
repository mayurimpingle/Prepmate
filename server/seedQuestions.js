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
  },

  // Software Tester
  {
    role: 'Software Tester',
    topic: 'Software Testing Basics',
    question: 'What is the main purpose of software testing?',
    options: [
      'To find defects',
      'To design websites',
      'To write documentation only',
      'To install software'
    ],
    correctAnswer: 'To find defects',
    explanation: 'Software testing helps identify defects and check whether software meets requirements.',
    difficulty: 'Easy'
  },
  {
    role: 'Software Tester',
    topic: 'Testing Types',
    question: 'Which testing is performed without knowing the internal code?',
    options: [
      'White Box Testing',
      'Black Box Testing',
      'Unit Testing',
      'Code Review'
    ],
    correctAnswer: 'Black Box Testing',
    explanation: 'Black Box Testing checks software functionality without examining its internal code.',
    difficulty: 'Easy'
  },

  // Data Engineer
  {
    role: 'Data Engineer',
    topic: 'Data Engineering Basics',
    question: 'What is ETL in data engineering?',
    options: [
      'Extract, Transform, Load',
      'Enter, Transfer, Link',
      'Execute, Test, Launch',
      'Export, Track, Learn'
    ],
    correctAnswer: 'Extract, Transform, Load',
    explanation: 'ETL is a process of extracting data, transforming it, and loading it into a destination.',
    difficulty: 'Easy'
  },
  {
    role: 'Data Engineer',
    topic: 'Databases',
    question: 'Which language is commonly used to query relational databases?',
    options: ['HTML', 'CSS', 'SQL', 'XML'],
    correctAnswer: 'SQL',
    explanation: 'SQL is used to retrieve and manage data in relational databases.',
    difficulty: 'Easy'
  },

  // Power BI Developer
  {
    role: 'Power BI Developer',
    topic: 'Power BI Basics',
    question: 'What is a dashboard in Power BI?',
    options: [
      'A collection of visualizations',
      'A programming language',
      'A database server',
      'A text editor'
    ],
    correctAnswer: 'A collection of visualizations',
    explanation: 'A Power BI dashboard presents important information through visualizations.',
    difficulty: 'Easy'
  },
  {
    role: 'Power BI Developer',
    topic: 'DAX',
    question: 'What does DAX stand for?',
    options: [
      'Data Analysis Expressions',
      'Digital Analytics Extension',
      'Data Access XML',
      'Database Application Exchange'
    ],
    correctAnswer: 'Data Analysis Expressions',
    explanation: 'DAX is a formula language used in Power BI for calculations and data analysis.',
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