const { createApp } = Vue;

createApp({
  data() {
    return {
      // Navigation state
      currentScreen: 'landing',
      
      // User data
      isLoggedIn: false,
      userName: '',
      userEmail: '',
      loginEmail: '',
      loginPassword: '',
      signupName: '',
      signupEmail: '',
      signupPassword: '',
      dailyReminder: true,
      
      // User stats
      streakDays: 7,
      totalXP: 1250,
      currentLeague: 'Silver',
      earnedXP: 0,
      accuracy: 100,
      perfectQuiz: false,
      
      // Modals
      showProfileModal: false,
      showXPModal: false,
      showStreakModal: false,
      
      // Monaco Editor State
      monacoReady: false,
      
      // XP History
      xpHistory: [
        { id: 1, type: 'signup', name: 'Joined CodeQuest', xp: 50, date: 'May 12, 2026' },
        { id: 2, type: 'daily', name: 'Daily Login Reward', xp: 10, date: 'May 13, 2026' },
        { id: 3, type: 'lesson', name: 'Variables & Data Types Concept', xp: 15, date: 'May 14, 2026' },
        { id: 4, type: 'quiz', name: 'Variables & Data Types Quiz', xp: 25, date: 'May 14, 2026' },
        { id: 5, type: 'quiz-perfect', name: 'Variables & Data Types Perfect Score Bonus', xp: 10, date: 'May 14, 2026' },
        { id: 6, type: 'coding', name: 'Variables & Data Types Coding Challenge', xp: 35, date: 'May 15, 2026' },
        { id: 7, type: 'daily', name: 'Daily Login Reward', xp: 10, date: 'May 16, 2026' }
      ],
      
      // Streak Calendar State (May 2026)
      calendarYear: 2026,
      calendarMonth: 4, // May
      attendedDates: [
        '2026-05-04', '2026-05-05', '2026-05-08', '2026-05-09', 
        '2026-05-10', '2026-05-13', '2026-05-14', '2026-05-15', 
        '2026-05-16', '2026-05-17', '2026-05-18', '2026-05-19'
      ],
      
      // Mascot
      showMascot: false,
      mascotMessage: "Welcome back! Ready for today's practice?",
      penguinBlink: false,
      penguinWave: false,
      
      // Confetti
      showConfetti: false,
      
      // Skill level toggle
      skillLevel: 'beginner',
      
      // Selections
      selectedSubject: null,
      selectedSubtopic: null,
      currentStep: null,
      
      // Motivational messages
      motivationalMessages: {
        welcome: [
          "Hey there! Ready to learn something awesome today?",
          "Welcome back! I've been waiting for you!",
          "Let's make today count! You've got this!",
          "Another day, another chance to grow. Let's do it!"
        ],
        afterReading: [
          "Wow, you're absorbing this like a sponge! Time to test those skills!",
          "Knowledge unlocked! Now let's see it in action!",
          "You read that like a pro! Ready for the quiz?",
          "Brain: fully charged! Let's put it to the test!",
          "That was some quality learning! Quiz time!"
        ],
        quizCorrect: [
          "Nailed it! You're on fire!",
          "Boom! That's what I'm talking about!",
          "Correct! Your brain is doing amazing things!",
          "Yes! You're crushing it!",
          "Perfect! Keep that momentum going!"
        ],
        quizIncorrect: [
          "Almost there! Mistakes help us learn!",
          "Not quite, but hey - every expert was once a beginner!",
          "Oops! But that's okay, now you'll never forget it!",
          "Learning moment! This one will stick with you now.",
          "Close! The important thing is you're trying!"
        ],
        quizComplete: [
          "Quiz conquered! You're doing amazing!",
          "Look at you go! Ready to write some code?",
          "Fantastic work! Now let's apply what you learned!",
          "Your brain is literally growing right now! Science says so!"
        ],
        perfectQuiz: [
          "PERFECT SCORE! You absolute legend!",
          "100%! I knew you could do it!",
          "Flawless! You're basically a genius!",
          "Perfect! I'm literally doing a happy dance right now!"
        ],
        codingStart: [
          "Time to code! Remember, Google is every programmer's best friend.",
          "Coding time! Don't worry, I'm here if you need hints!",
          "Let's write some code! Start simple, you can do this!",
          "Here we go! Remember - there's no wrong way to learn!"
        ],
        codingHint: [
          "Need a hint? No shame in that! Real devs Google stuff all the time!",
          "Stuck? That's totally normal! Here's a little help...",
          "Even senior developers ask for help. Here you go!"
        ],
        codingSuccess: [
          "IT WORKS! You just wrote real code!",
          "Amazing! Your code is running! How cool is that?!",
          "Success! You're officially a coder now!",
          "Beautiful code! You should be proud!"
        ],
        completion: [
          "You did it! I'm so proud of you!",
          "Skill mastered! You're becoming a real programmer!",
          "Incredible work! Your dedication is inspiring!",
          "Another skill in the bag! You're unstoppable!"
        ],
        streakEncouragement: [
          "day streak! You're building an amazing habit!",
          "days in a row! Consistency is your superpower!",
          "day streak! Keep it up and you'll be a pro in no time!"
        ],
        comeBack: [
          "Hey! I missed you! Ready to continue?",
          "You're back! Let's pick up where we left off!",
          "Welcome back, friend! Your streak awaits!"
        ]
      },
      
      // Subjects data
      subjects: [
        {
          id: 'python',
          name: 'Python',
          icon: '&#128013;',
          description: 'Perfect for beginners. Learn programming fundamentals with a friendly syntax.',
          recommended: true,
          locked: false,
          progress: 15
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          icon: '&#9889;',
          description: 'Build interactive websites and web applications.',
          recommended: false,
          locked: false,
          progress: 0
        },
        {
          id: 'ml',
          name: 'Machine Learning',
          icon: '&#129302;',
          description: 'Teach computers to learn from data.',
          recommended: false,
          locked: true,
          progress: 0
        }
      ],
      
      // Subtopics for Python
      subtopics: {
        python: [
          {
            id: 'variables',
            name: 'Variables & Data Types',
            description: 'Store and work with different kinds of data',
            recommended: true,
            completed: true,
            locked: false,
            xp: 50
          },
          {
            id: 'loops',
            name: 'Loops',
            description: 'Repeat actions efficiently with for and while loops',
            recommended: true,
            completed: false,
            locked: false,
            xp: 75
          },
          {
            id: 'conditionals',
            name: 'Conditionals',
            description: 'Make decisions in your code with if/else statements',
            recommended: false,
            completed: false,
            locked: false,
            xp: 60
          },
          {
            id: 'arrays',
            name: 'Lists & Arrays',
            description: 'Store collections of data in ordered sequences',
            recommended: false,
            completed: false,
            locked: true,
            xp: 80
          },
          {
            id: 'functions',
            name: 'Functions',
            description: 'Create reusable blocks of code',
            recommended: false,
            completed: false,
            locked: true,
            xp: 100
          },
          {
            id: 'hashmaps',
            name: 'Dictionaries',
            description: 'Store data in key-value pairs',
            recommended: false,
            completed: false,
            locked: true,
            xp: 90
          }
        ],
        javascript: [
          {
            id: 'js-basics',
            name: 'JavaScript Basics',
            description: 'Variables, operators, and basic syntax',
            recommended: true,
            completed: false,
            locked: false,
            xp: 50
          },
          {
            id: 'dom',
            name: 'DOM Manipulation',
            description: 'Interact with web page elements',
            recommended: false,
            completed: false,
            locked: true,
            xp: 80
          }
        ]
      },
      
      // Roadmap steps
      roadmapSteps: [
        {
          id: 'read',
          title: 'Learn the Concept',
          type: 'Reading',
          duration: 2,
          xp: 15,
          completed: false
        },
        {
          id: 'quiz',
          title: 'Test Your Knowledge',
          type: 'Quiz',
          duration: 3,
          xp: 25,
          completed: false
        },
        {
          id: 'code',
          title: 'Apply What You Learned',
          type: 'Coding Challenge',
          duration: 5,
          xp: 35,
          completed: false
        }
      ],
      
      // Reading content
      readingProgress: 0,
      readingTimeLeft: 120,
      readingContent: {
        title: 'Understanding Loops in Python',
        sections: [
          {
            heading: 'What are Loops?',
            text: 'Loops allow you to <strong>repeat a block of code</strong> multiple times. Instead of writing the same code over and over, you can use a loop to do it automatically.',
            tip: 'Think of loops like a playlist on repeat - the same songs play again and again until you stop it!'
          },
          {
            heading: 'The For Loop',
            text: 'A <strong>for loop</strong> repeats code for each item in a sequence. It\'s perfect when you know how many times you want to repeat.',
            code: 'for i in range(5):\n    print("Hello!")\n\n# This prints "Hello!" 5 times'
          },
          {
            heading: 'The While Loop',
            text: 'A <strong>while loop</strong> keeps running as long as a condition is true. It\'s great when you don\'t know exactly how many times to repeat.',
            code: 'count = 0\nwhile count < 3:\n    print(count)\n    count = count + 1\n\n# Output: 0, 1, 2'
          }
        ]
      },
      
      // Quiz state
      quizProgress: 0,
      quizTimeLeft: 180,
      currentQuestionIndex: 0,
      selectedAnswer: null,
      showAnswer: false,
      isCorrect: false,
      correctAnswers: 0,
      quizQuestions: [
        {
          question: 'What does this code print?',
          code: 'for i in range(3):\n    print(i)',
          options: ['1 2 3', '0 1 2', '0 1 2 3', '1 2'],
          correct: 1,
          explanation: 'range(3) creates numbers 0, 1, 2. Python starts counting from 0!'
        },
        {
          question: 'Which loop is best when you know exactly how many times to repeat?',
          options: ['while loop', 'for loop', 'if statement', 'function'],
          correct: 1,
          explanation: 'For loops are ideal when you know the number of iterations in advance.'
        },
        {
          question: 'What happens if a while loop condition is always True?',
          options: ['It runs once', 'It never runs', 'It runs forever (infinite loop)', 'It throws an error'],
          correct: 2,
          explanation: 'If the condition never becomes False, the loop runs infinitely. Always ensure your loop has an exit condition!'
        }
      ],
      
      // Coding task state
      codingProgress: 0,
      codingTimeLeft: 300,
      showHint: false,
      userCode: '# Write your solution here\n\n',
      codeOutput: '',
      codeSuccess: false,
      codingTask: {
        title: 'Sum the Numbers',
        description: 'Write a for loop that calculates the sum of all numbers from 1 to 10 and prints the result.',
        example: {
          input: 'Numbers 1 to 10',
          output: '55'
        },
        hint: 'Start with a variable total = 0, then use a for loop with range(1, 11) to add each number to total.',
        starterCode: '# Write your solution here\n\ntotal = 0\n# Add your for loop below\n\n\nprint(total)'
      }
    };
  },
  
  computed: {
    filteredSubtopics() {
      if (!this.selectedSubject) return [];
      const topics = this.subtopics[this.selectedSubject.id] || [];
      if (this.skillLevel === 'familiar') {
        return topics.map(t => ({ ...t, locked: false }));
      }
      return topics;
    },
    
    completedSteps() {
      return this.roadmapSteps.filter(s => s.completed).length;
    },
    
    currentQuestion() {
      return this.quizQuestions[this.currentQuestionIndex] || {};
    },
    
    currentMonthName() {
      const monthNames = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ];
      return monthNames[this.calendarMonth];
    },
    
    calendarDays() {
      const year = this.calendarYear;
      const month = this.calendarMonth;
      
      const firstDayIndex = new Date(year, month, 1).getDay(); 
      const totalDays = new Date(year, month + 1, 0).getDate();
      
      const days = [];
      
      const prevMonthDays = new Date(year, month, 0).getDate();
      for (let i = firstDayIndex - 1; i >= 0; i--) {
        days.push({
          dayNumber: prevMonthDays - i,
          isCurrentMonth: false,
          dateString: ''
        });
      }
      
      for (let d = 1; d <= totalDays; d++) {
        const dateStr = `${year}-${(month + 1).toString().padStart(2, '0')}-${d.toString().padStart(2, '0')}`;
        days.push({
          dayNumber: d,
          isCurrentMonth: true,
          dateString: dateStr,
          attended: this.attendedDates.includes(dateStr),
          isToday: d === 19 && month === 4 && year === 2026
        });
      }
      
      return days;
    }
  },
  
  methods: {
    // Random message picker
    getRandomMessage(category) {
      const messages = this.motivationalMessages[category];
      return messages[Math.floor(Math.random() * messages.length)];
    },
    
    // Confetti
    getConfettiStyle(index) {
      const colors = ['#5B8DEE', '#4CAF50', '#FFD700', '#FF6B35', '#E91E63', '#00BCD4'];
      const color = colors[index % colors.length];
      const left = Math.random() * 100;
      const delay = Math.random() * 3;
      const duration = 3 + Math.random() * 2;
      const size = 8 + Math.random() * 8;
      
      return {
        left: `${left}%`,
        backgroundColor: color,
        width: `${size}px`,
        height: `${size}px`,
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`
      };
    },
    
    triggerConfetti() {
      this.showConfetti = true;
      setTimeout(() => {
        this.showConfetti = false;
      }, 5000);
    },
    
    // Penguin animations
    makePenguinWave() {
      this.penguinWave = true;
      setTimeout(() => {
        this.penguinWave = false;
      }, 1000);
    },
    
    makePenguinBlink() {
      this.penguinBlink = true;
      setTimeout(() => {
        this.penguinBlink = false;
      }, 200);
    },
    
    // Auth methods
    login() {
      // Simulated login
      this.userName = this.loginEmail.split('@')[0];
      this.userEmail = this.loginEmail;
      this.isLoggedIn = true;
      this.currentScreen = 'subjects';
      this.updateMascot(this.getRandomMessage('welcome'));
      this.makePenguinWave();
    },
    
    signup() {
      // Simulated signup
      this.userName = this.signupName || this.signupEmail.split('@')[0];
      this.userEmail = this.signupEmail;
      this.isLoggedIn = true;
      this.streakDays = 1;
      this.totalXP = 50;
      this.xpHistory = [
        { id: Date.now(), type: 'signup', name: 'Joined CodeQuest Reward', xp: 50, date: 'Today' }
      ];
      this.attendedDates = ['2026-05-19'];
      this.currentScreen = 'subjects';
      this.updateMascot(`Hi ${this.userName}! I'm Pip, your coding buddy! Let's start learning!`);
      this.makePenguinWave();
    },
    
    logout() {
      this.isLoggedIn = false;
      this.currentScreen = 'landing';
      this.userName = '';
      this.userEmail = '';
    },
    
    // Navigation
    goBack() {
      if (this.currentScreen === 'subtopics') {
        this.currentScreen = 'subjects';
        this.selectedSubject = null;
      } else if (this.currentScreen === 'roadmap') {
        this.currentScreen = 'subtopics';
      }
    },
    
    selectSubject(subject) {
      this.selectedSubject = subject;
      this.currentScreen = 'subtopics';
      this.updateMascot(`Great choice! ${subject.name} is awesome! Pick a skill to master.`);
    },
    
    selectSubtopic(topic) {
      if (topic.completed) {
        this.updateMascot("You've already mastered this! Want to review? Practice makes perfect!");
      } else {
        this.updateMascot("This will take about 10 minutes. You've totally got this!");
      }
      this.selectedSubtopic = topic;
      this.currentScreen = 'roadmap';
      this.resetRoadmap();
      this.currentStep = 'read';
    },
    
    resetRoadmap() {
      this.roadmapSteps.forEach(step => {
        step.completed = false;
      });
      this.earnedXP = 0;
      this.correctAnswers = 0;
      this.perfectQuiz = false;
    },
    
    startStep(step, index) {
      if (index > 0 && !this.roadmapSteps[index - 1].completed) {
        this.updateMascot("Complete the previous step first! One step at a time!");
        return;
      }
      
      this.currentStep = step.id;
      
      if (step.id === 'read') {
        this.currentScreen = 'reading';
        this.readingProgress = 0;
        this.startTimer('reading');
        this.updateMascot("Take your time reading. Understanding is more important than speed!");
      } else if (step.id === 'quiz') {
        this.currentScreen = 'quiz';
        this.quizProgress = 0;
        this.currentQuestionIndex = 0;
        this.selectedAnswer = null;
        this.showAnswer = false;
        this.correctAnswers = 0;
        this.startTimer('quiz');
        this.updateMascot("Quiz time! Don't worry, you've got this. Trust what you just learned!");
      } else if (step.id === 'code') {
        this.currentScreen = 'coding';
        this.codingProgress = 0;
        this.userCode = this.codingTask.starterCode;
        this.codeOutput = '';
        this.showHint = false;
        this.startTimer('coding');
        this.updateMascot(this.getRandomMessage('codingStart'));
        this.initMonaco();
      }
    },
    
    // Timer
    startTimer(type) {
      if (type === 'reading') {
        this.readingTimeLeft = 120;
      } else if (type === 'quiz') {
        this.quizTimeLeft = 180;
      } else if (type === 'coding') {
        this.codingTimeLeft = 300;
      }
    },
    
    formatTime(seconds) {
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    },
    
    // Reading
    completeReading() {
      this.readingProgress = 100;
      this.roadmapSteps[0].completed = true;
      this.earnedXP += 15;
      this.totalXP += 15;
      
      // Log XP History
      const subtopicName = this.selectedSubtopic ? this.selectedSubtopic.name : 'Loops';
      this.xpHistory.unshift({
        id: Date.now(),
        type: 'lesson',
        name: `${subtopicName} Concept`,
        xp: 15,
        date: 'Today'
      });
      
      this.currentScreen = 'roadmap';
      this.currentStep = 'quiz';
      this.updateMascot(this.getRandomMessage('afterReading'));
      this.makePenguinWave();
    },
    
    // Quiz
    selectAnswer(idx) {
      this.selectedAnswer = idx;
    },
    
    checkAnswer() {
      this.showAnswer = true;
      this.isCorrect = this.selectedAnswer === this.currentQuestion.correct;
      if (this.isCorrect) {
        this.correctAnswers++;
        this.updateMascot(this.getRandomMessage('quizCorrect'));
        this.makePenguinWave();
      } else {
        this.updateMascot(this.getRandomMessage('quizIncorrect'));
      }
      this.quizProgress = ((this.currentQuestionIndex + 1) / this.quizQuestions.length) * 100;
    },
    
    nextQuestion() {
      if (this.currentQuestionIndex < this.quizQuestions.length - 1) {
        this.currentQuestionIndex++;
        this.selectedAnswer = null;
        this.showAnswer = false;
      } else {
        this.completeQuiz();
      }
    },
    
    completeQuiz() {
      this.roadmapSteps[1].completed = true;
      this.earnedXP += 25;
      this.totalXP += 25;
      this.accuracy = Math.round((this.correctAnswers / this.quizQuestions.length) * 100);
      
      const subtopicName = this.selectedSubtopic ? this.selectedSubtopic.name : 'Loops';
      
      // Log XP History - Quiz Completion
      this.xpHistory.unshift({
        id: Date.now(),
        type: 'quiz',
        name: `${subtopicName} Quiz`,
        xp: 25,
        date: 'Today'
      });
      
      // Check for perfect score
      if (this.correctAnswers === this.quizQuestions.length) {
        this.perfectQuiz = true;
        this.triggerConfetti();
        this.updateMascot(this.getRandomMessage('perfectQuiz'));
        this.makePenguinWave();
        // Bonus XP for perfect score
        this.earnedXP += 10;
        this.totalXP += 10;
        
        // Log XP History - Perfect Score Bonus
        this.xpHistory.unshift({
          id: Date.now() + 1,
          type: 'quiz-perfect',
          name: `${subtopicName} Perfect Score Bonus`,
          xp: 10,
          date: 'Today'
        });
      } else {
        this.updateMascot(this.getRandomMessage('quizComplete'));
      }
      
      this.currentScreen = 'roadmap';
      this.currentStep = 'code';
    },
    
    // Coding
    resetCode() {
      this.userCode = this.codingTask.starterCode;
      this.codeOutput = '';
      if (this.editor) {
        this.editor.setValue(this.codingTask.starterCode);
      }
    },
    
    runCode() {
      // Simulated code execution
      if (this.userCode.includes('for') && this.userCode.includes('range') && this.userCode.includes('total')) {
        this.codeOutput = '55';
        this.codeSuccess = true;
        this.updateMascot("Looking good! Your code is working! Ready to submit?");
      } else if (this.userCode.includes('print')) {
        this.codeOutput = 'Hmm, the output doesn\'t match. Try using a for loop with range(1, 11)';
        this.codeSuccess = false;
        this.updateMascot("Almost there! Keep trying, you're so close!");
      } else {
        this.codeOutput = 'Make sure to print your result!';
        this.codeSuccess = false;
        this.updateMascot("Don't forget to print your answer! You can do this!");
      }
    },
    
    submitCode() {
      this.runCode();
      if (this.codeSuccess) {
        this.completeCoding();
      } else {
        this.updateMascot("Not quite right yet, but that's okay! Every bug is a learning opportunity!");
      }
    },
    
    completeCoding() {
      this.roadmapSteps[2].completed = true;
      this.earnedXP += 35;
      this.totalXP += 35;
      
      const subtopicName = this.selectedSubtopic ? this.selectedSubtopic.name : 'Loops';
      
      // Log XP History - Coding Challenge
      this.xpHistory.unshift({
        id: Date.now(),
        type: 'coding',
        name: `${subtopicName} Coding Challenge`,
        xp: 35,
        date: 'Today'
      });
      
      // Log attendance date for streak calendar
      const todayStr = '2026-05-19';
      if (!this.attendedDates.includes(todayStr)) {
        this.attendedDates.push(todayStr);
      }
      
      this.updateMascot(this.getRandomMessage('codingSuccess'));
      this.makePenguinWave();
      this.triggerConfetti();
      
      setTimeout(() => {
        this.currentScreen = 'completion';
        this.updateMascot(this.getRandomMessage('completion'));
      }, 1500);
    },
    
    exitLesson() {
      this.currentScreen = 'roadmap';
      this.updateMascot("No worries! Take a break and come back when you're ready. I'll be here!");
    },
    
    // Completion
    continueToNext() {
      this.selectedSubtopic.completed = true;
      const nextTopic = this.filteredSubtopics.find(t => !t.completed && !t.locked);
      if (nextTopic) {
        this.selectSubtopic(nextTopic);
        this.updateMascot("Onward to the next adventure! You're on a roll!");
      } else {
        this.currentScreen = 'subtopics';
        this.updateMascot("Amazing progress! You're really getting the hang of this!");
      }
    },
    
    backToSubjects() {
      this.currentScreen = 'subjects';
      this.selectedSubject = null;
      this.selectedSubtopic = null;
      this.earnedXP = 0;
      this.updateMascot(`Great session, ${this.userName}! See you next time!`);
    },
    
    // Mascot
    updateMascot(message) {
      this.mascotMessage = message;
      this.showMascot = true;
      this.makePenguinBlink();
      
      clearTimeout(this.mascotTimeout);
      this.mascotTimeout = setTimeout(() => {
        this.showMascot = false;
      }, 5000);
    },
    
    initMonaco() {
      if (!this.monacoReady) return;
      
      this.$nextTick(() => {
        const container = document.getElementById('monaco-editor');
        if (!container) return;
        
        // If an editor instance already exists, dispose it to prevent duplicates
        if (this.editor) {
          this.editor.dispose();
        }
        
        this.editor = monaco.editor.create(container, {
          value: this.userCode || this.codingTask.starterCode,
          language: 'python',
          theme: 'vs-dark',
          automaticLayout: true,
          fontSize: 14,
          fontFamily: "'Fira Code', Consolas, Monaco, monospace",
          minimap: { enabled: false },
          roundedSelection: true,
          scrollBeyondLastLine: false,
          cursorBlinking: 'smooth',
          cursorSmoothCaretAnimation: 'on',
          padding: { top: 12, bottom: 12 },
          scrollbar: {
            verticalScrollbarSize: 10,
            horizontalScrollbarSize: 10
          }
        });
        
        // Sync Monaco updates to Vue reactive data userCode
        this.editor.onDidChangeModelContent(() => {
          this.userCode = this.editor.getValue();
        });
      });
    }
  },
  
  mounted() {
    // Periodic penguin blink
    setInterval(() => {
      if (Math.random() > 0.7) {
        this.makePenguinBlink();
      }
    }, 3000);
    
    // Load Monaco Editor dynamically
    if (typeof require !== 'undefined') {
      require.config({ paths: { vs: 'https://cdnjs.cloudflare.com/ajax/libs/monaco-editor/0.39.0/min/vs' } });
      require(['vs/editor/editor.main'], () => {
        this.monacoReady = true;
        if (this.currentScreen === 'coding') {
          this.initMonaco();
        }
      });
    }
  }
}).mount('#app');
