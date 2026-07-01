export const demoQuizzes = [
  {
    _id: 'quiz-climate-101',
    title: 'Climate Change Fundamentals',
    subject: 'Environmental Science',
    module: 'Climate Change',
    classLevel: 'Class 8',
    timeLimitSeconds: 420,
    xpReward: 120,
    createdByName: 'Meera Iyer',
    createdAt: new Date().toISOString(),
    questions: [
      {
        question: 'Which gas is a major contributor to global warming?',
        options: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Helium'],
        answer: 'Carbon dioxide',
        difficulty: 'Easy',
        explanation: 'Carbon dioxide traps heat in the atmosphere and increases the greenhouse effect.'
      },
      {
        question: 'Which action reduces a student carbon footprint most directly?',
        options: ['Cycling to school', 'Using more plastic', 'Burning waste', 'Leaving lights on'],
        answer: 'Cycling to school',
        difficulty: 'Easy',
        explanation: 'Cycling avoids fossil-fuel emissions from short-distance transport.'
      }
    ]
  },
  {
    _id: 'quiz-water-101',
    title: 'Water Conservation Basics',
    subject: 'Geography',
    module: 'Water Conservation',
    classLevel: 'Class 7',
    timeLimitSeconds: 360,
    xpReward: 100,
    createdByName: 'Meera Iyer',
    createdAt: new Date().toISOString(),
    questions: [
      {
        question: 'What is rainwater harvesting?',
        options: ['Collecting and storing rainwater', 'Wasting tap water', 'Polluting rivers', 'Using only bottled water'],
        answer: 'Collecting and storing rainwater',
        difficulty: 'Easy',
        explanation: 'Rainwater harvesting stores rain for later use or groundwater recharge.'
      },
      {
        question: 'Which habit saves water at home?',
        options: ['Fixing leaking taps', 'Running taps continuously', 'Washing vehicles daily', 'Ignoring overflow'],
        answer: 'Fixing leaking taps',
        difficulty: 'Easy',
        explanation: 'Leaks can waste many litres daily, so repairs create immediate savings.'
      }
    ]
  }
];

export const quizAttempts = [];
