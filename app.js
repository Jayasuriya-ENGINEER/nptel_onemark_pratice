// Quiz data - all 40 questions
const quizData = [
  {
    id: 1,
    question: "What is the primary goal of imitation learning in Unity ML-Agents?",
    options: [
      "To create 3D models",
      "To imitate user interface elements",
      "To train agents by mimicking recorded player behavior",
      "To create physics simulations",
      "None of these"
    ],
    correctAnswer: "To train agents by mimicking recorded player behavior"
  },
  {
    id: 2,
    question: "Which of the following is a critical step in imitation learning?",
    options: [
      "Generating a terrain",
      "Recording a player demo",
      "Using ray tracing",
      "Compiling assets",
      "None of these"
    ],
    correctAnswer: "Recording a player demo"
  },
  {
    id: 3,
    question: "Which tool is essential for developing Cardboard VR games in Unity?",
    options: [
      "SteamVR SDK",
      "Oculus Integration",
      "Google VR SDK (GVR)",
      "HTC Vive SDK",
      "None of these"
    ],
    correctAnswer: "Google VR SDK (GVR)"
  },
  {
    id: 4,
    question: "What is the main use of the Google Cardboard platform?",
    options: [
      "Creating AR applications",
      "Developing high-end desktop VR",
      "Affordable mobile VR experiences",
      "Game console VR",
      "None of these"
    ],
    correctAnswer: "Affordable mobile VR experiences"
  },
  {
    id: 5,
    question: "In the Whack-a-Mole Unity game, what kind of gameplay is being simulated?",
    options: [
      "Survival combat",
      "Quick reflex and timing interaction",
      "First-person exploration",
      "Puzzle solving",
      "None of these"
    ],
    correctAnswer: "Quick reflex and timing interaction"
  },
  {
    id: 6,
    question: "Which software is introduced for 3D modeling in Lecture 10?",
    options: [
      "Unity",
      "Maya",
      "Cinema 4D",
      "Blender",
      "None of these"
    ],
    correctAnswer: "Blender"
  },
  {
    id: 7,
    question: "What Blender feature is used to create symmetry in 3D models?",
    options: [
      "Layering",
      "Shading",
      "Mirroring",
      "Texturing",
      "None of these"
    ],
    correctAnswer: "Mirroring"
  },
  {
    id: 8,
    question: "What does the 'Emulate Numpad' setting in Blender help with?",
    options: [
      "Changing model color",
      "Switching rendering modes",
      "Controlling camera views using a regular keyboard",
      "Animating objects",
      "None of these"
    ],
    correctAnswer: "Controlling camera views using a regular keyboard"
  },
  {
    id: 9,
    question: "What is the benefit of using a demo recording in imitation learning?",
    options: [
      "To render high-resolution graphics",
      "To enable the AI to replicate the player's actions",
      "To record user feedback",
      "To analyze textures",
      "None of these"
    ],
    correctAnswer: "To enable the AI to replicate the player's actions"
  },
  {
    id: 10,
    question: "Which hardware platform is typically used to test Google Cardboard apps?",
    options: [
      "High-end gaming PC",
      "AR headset",
      "Android/iOS smartphone",
      "VR treadmill",
      "None of these"
    ],
    correctAnswer: "Android/iOS smartphone"
  },
  // Additional 30 questions to make it 40 total
  {
    id: 11,
    question: "What is the purpose of ML-Agents Toolkit in Unity?",
    options: [
      "To create textures",
      "To enable machine learning for game characters",
      "To debug code",
      "To build user interfaces",
      "None of these"
    ],
    correctAnswer: "To enable machine learning for game characters"
  },
  {
    id: 12,
    question: "Which programming language is primarily used in Unity?",
    options: [
      "Python",
      "Java",
      "C#",
      "C++",
      "None of these"
    ],
    correctAnswer: "C#"
  },
  {
    id: 13,
    question: "What is a NavMesh in Unity?",
    options: [
      "A texture mapping tool",
      "A navigation system for AI pathfinding",
      "A 3D modeling feature",
      "A lighting system",
      "None of these"
    ],
    correctAnswer: "A navigation system for AI pathfinding"
  },
  {
    id: 14,
    question: "What does VR stand for?",
    options: [
      "Virtual Reality",
      "Visual Rendering",
      "Vector Rotation",
      "Vertex Resolution",
      "None of these"
    ],
    correctAnswer: "Virtual Reality"
  },
  {
    id: 15,
    question: "What is the main advantage of using Blender?",
    options: [
      "It's free and open source",
      "It only works on Mac",
      "It requires no learning curve",
      "It's only for 2D graphics",
      "None of these"
    ],
    correctAnswer: "It's free and open source"
  },
  {
    id: 16,
    question: "What is a rigidbody component in Unity used for?",
    options: [
      "Creating animations",
      "Enabling physics simulation",
      "Managing audio",
      "Handling user input",
      "None of these"
    ],
    correctAnswer: "Enabling physics simulation"
  },
  {
    id: 17,
    question: "What is the purpose of a collider in Unity?",
    options: [
      "To add colors to objects",
      "To detect physical interactions between objects",
      "To create particle effects",
      "To manage game levels",
      "None of these"
    ],
    correctAnswer: "To detect physical interactions between objects"
  },
  {
    id: 18,
    question: "What does AR stand for in gaming?",
    options: [
      "Artificial Reality",
      "Augmented Reality",
      "Animated Rendering",
      "Advanced Resolution",
      "None of these"
    ],
    correctAnswer: "Augmented Reality"
  },
  {
    id: 19,
    question: "What is a prefab in Unity?",
    options: [
      "A pre-built level",
      "A reusable game object template",
      "A shader effect",
      "A sound file",
      "None of these"
    ],
    correctAnswer: "A reusable game object template"
  },
  {
    id: 20,
    question: "What is the purpose of the Unity Asset Store?",
    options: [
      "To sell games",
      "To download game assets and tools",
      "To host multiplayer servers",
      "To compile code",
      "None of these"
    ],
    correctAnswer: "To download game assets and tools"
  },
  {
    id: 21,
    question: "What is a shader in game development?",
    options: [
      "A 3D model",
      "A program that determines how surfaces are rendered",
      "A sound effect",
      "A game script",
      "None of these"
    ],
    correctAnswer: "A program that determines how surfaces are rendered"
  },
  {
    id: 22,
    question: "What does FPS typically stand for in gaming?",
    options: [
      "File Processing System",
      "Frames Per Second",
      "First Person Shooter",
      "Both B and C",
      "None of these"
    ],
    correctAnswer: "Both B and C"
  },
  {
    id: 23,
    question: "What is the purpose of UV mapping in 3D modeling?",
    options: [
      "To add physics",
      "To apply textures to 3D models",
      "To create animations",
      "To manage lighting",
      "None of these"
    ],
    correctAnswer: "To apply textures to 3D models"
  },
  {
    id: 24,
    question: "What is a skybox in Unity?",
    options: [
      "A type of camera",
      "A background that surrounds the entire scene",
      "A storage container",
      "A debugging tool",
      "None of these"
    ],
    correctAnswer: "A background that surrounds the entire scene"
  },
  {
    id: 25,
    question: "What is the main purpose of LOD (Level of Detail) in game development?",
    options: [
      "To improve audio quality",
      "To optimize performance by reducing detail at distance",
      "To create better textures",
      "To manage game saves",
      "None of these"
    ],
    correctAnswer: "To optimize performance by reducing detail at distance"
  },
  {
    id: 26,
    question: "What is a particle system used for in Unity?",
    options: [
      "Creating AI behavior",
      "Simulating effects like fire, smoke, and rain",
      "Managing game audio",
      "Building terrain",
      "None of these"
    ],
    correctAnswer: "Simulating effects like fire, smoke, and rain"
  },
  {
    id: 27,
    question: "What is the purpose of a game engine?",
    options: [
      "To design 3D models only",
      "To provide tools and framework for game development",
      "To publish games on stores",
      "To create music",
      "None of these"
    ],
    correctAnswer: "To provide tools and framework for game development"
  },
  {
    id: 28,
    question: "What is ray casting in game development?",
    options: [
      "A lighting technique",
      "A method to detect what's in a specific direction",
      "A sound propagation method",
      "A texture technique",
      "None of these"
    ],
    correctAnswer: "A method to detect what's in a specific direction"
  },
  {
    id: 29,
    question: "What is the purpose of an animator controller in Unity?",
    options: [
      "To manage scene transitions",
      "To control animation states and transitions",
      "To handle physics",
      "To create UI elements",
      "None of these"
    ],
    correctAnswer: "To control animation states and transitions"
  },
  {
    id: 30,
    question: "What is a sprite in 2D game development?",
    options: [
      "A 3D model",
      "A 2D graphic object",
      "A sound effect",
      "A code script",
      "None of these"
    ],
    correctAnswer: "A 2D graphic object"
  },
  {
    id: 31,
    question: "What does GUI stand for in game development?",
    options: [
      "Game User Integration",
      "Graphical User Interface",
      "Global Unity Interface",
      "Graphics Update Interface",
      "None of these"
    ],
    correctAnswer: "Graphical User Interface"
  },
  {
    id: 32,
    question: "What is the purpose of a camera component in Unity?",
    options: [
      "To record gameplay",
      "To define what the player sees",
      "To create lighting",
      "To manage audio",
      "None of these"
    ],
    correctAnswer: "To define what the player sees"
  },
  {
    id: 33,
    question: "What is a mesh in 3D graphics?",
    options: [
      "A texture file",
      "A collection of vertices, edges, and faces defining a 3D shape",
      "A lighting setup",
      "A camera angle",
      "None of these"
    ],
    correctAnswer: "A collection of vertices, edges, and faces defining a 3D shape"
  },
  {
    id: 34,
    question: "What is the purpose of post-processing in game graphics?",
    options: [
      "To add models to the scene",
      "To enhance visual quality with effects applied after rendering",
      "To compress game files",
      "To manage game logic",
      "None of these"
    ],
    correctAnswer: "To enhance visual quality with effects applied after rendering"
  },
  {
    id: 35,
    question: "What is a bone in 3D character rigging?",
    options: [
      "A type of material",
      "A control point for animation and deformation",
      "A collision shape",
      "A lighting element",
      "None of these"
    ],
    correctAnswer: "A control point for animation and deformation"
  },
  {
    id: 36,
    question: "What is the purpose of normal mapping in 3D graphics?",
    options: [
      "To create basic shapes",
      "To add detail without increasing polygon count",
      "To manage game saves",
      "To control AI behavior",
      "None of these"
    ],
    correctAnswer: "To add detail without increasing polygon count"
  },
  {
    id: 37,
    question: "What is a game loop?",
    options: [
      "A circular level design",
      "The core cycle that runs continuously while the game is active",
      "A type of animation",
      "A sound effect",
      "None of these"
    ],
    correctAnswer: "The core cycle that runs continuously while the game is active"
  },
  {
    id: 38,
    question: "What is anti-aliasing in computer graphics?",
    options: [
      "A technique to prevent game crashes",
      "A technique to smooth jagged edges in images",
      "A method to compress textures",
      "A way to speed up rendering",
      "None of these"
    ],
    correctAnswer: "A technique to smooth jagged edges in images"
  },
  {
    id: 39,
    question: "What is the purpose of a state machine in game AI?",
    options: [
      "To save game progress",
      "To manage different behavior states of an AI agent",
      "To create visual effects",
      "To handle user input",
      "None of these"
    ],
    correctAnswer: "To manage different behavior states of an AI agent"
  },
  {
    id: 40,
    question: "What is occlusion culling in game optimization?",
    options: [
      "Removing unused code",
      "Not rendering objects that are blocked from view",
      "Compressing audio files",
      "Reducing texture size",
      "None of these"
    ],
    correctAnswer: "Not rendering objects that are blocked from view"
  }
];

// Quiz state - stored in memory (no localStorage)
let currentQuestionIndex = 0;
let userAnswers = new Array(quizData.length).fill(null);
let quizStarted = false;

// DOM elements
const welcomeScreen = document.getElementById('welcomeScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const startBtn = document.getElementById('startBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const retryBtn = document.getElementById('retryBtn');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const currentQuestionEl = document.getElementById('currentQuestion');
const totalQuestionsEl = document.getElementById('totalQuestions');
const answeredCountEl = document.getElementById('answeredCount');
const progressBar = document.getElementById('progressBar');

// Initialize
function init() {
  totalQuestionsEl.textContent = quizData.length;
  startBtn.addEventListener('click', startQuiz);
  prevBtn.addEventListener('click', previousQuestion);
  nextBtn.addEventListener('click', nextQuestion);
  submitBtn.addEventListener('click', showResults);
  retryBtn.addEventListener('click', resetQuiz);
}

// Start quiz
function startQuiz() {
  quizStarted = true;
  showScreen('quiz');
  loadQuestion(0);
}

// Show specific screen
function showScreen(screen) {
  welcomeScreen.classList.remove('active');
  quizScreen.classList.remove('active');
  resultsScreen.classList.remove('active');
  
  if (screen === 'welcome') welcomeScreen.classList.add('active');
  if (screen === 'quiz') quizScreen.classList.add('active');
  if (screen === 'results') resultsScreen.classList.add('active');
}

// Load question
function loadQuestion(index) {
  currentQuestionIndex = index;
  const question = quizData[index];
  
  questionText.textContent = question.question;
  currentQuestionEl.textContent = index + 1;
  
  // Clear options
  optionsContainer.innerHTML = '';
  
  // Create options
  const optionLetters = ['A', 'B', 'C', 'D', 'E'];
  question.options.forEach((option, i) => {
    const optionDiv = document.createElement('div');
    optionDiv.className = 'option';
    if (userAnswers[index] === option) {
      optionDiv.classList.add('selected');
    }
    
    optionDiv.innerHTML = `
      <div class="option-label">
        <span class="option-letter">${optionLetters[i]}</span>
        <span class="option-text">${option}</span>
      </div>
    `;
    
    optionDiv.addEventListener('click', () => selectOption(option));
    optionsContainer.appendChild(optionDiv);
  });
  
  // Update navigation buttons
  prevBtn.disabled = index === 0;
  
  if (index === quizData.length - 1) {
    nextBtn.style.display = 'none';
    submitBtn.style.display = 'block';
  } else {
    nextBtn.style.display = 'block';
    submitBtn.style.display = 'none';
  }
  
  updateProgress();
}

// Select option
function selectOption(option) {
  userAnswers[currentQuestionIndex] = option;
  
  // Update UI
  const options = optionsContainer.querySelectorAll('.option');
  options.forEach(opt => {
    opt.classList.remove('selected');
    if (opt.querySelector('.option-text').textContent === option) {
      opt.classList.add('selected');
    }
  });
  
  updateProgress();
}

// Update progress
function updateProgress() {
  const answeredCount = userAnswers.filter(a => a !== null).length;
  answeredCountEl.textContent = answeredCount;
  
  const progressPercent = ((currentQuestionIndex + 1) / quizData.length) * 100;
  progressBar.style.width = progressPercent + '%';
}

// Navigation
function previousQuestion() {
  if (currentQuestionIndex > 0) {
    loadQuestion(currentQuestionIndex - 1);
  }
}

function nextQuestion() {
  if (currentQuestionIndex < quizData.length - 1) {
    loadQuestion(currentQuestionIndex + 1);
  }
}

// Show results
function showResults() {
  showScreen('results');
  
  // Calculate score
  let correctCount = 0;
  quizData.forEach((question, index) => {
    if (userAnswers[index] === question.correctAnswer) {
      correctCount++;
    }
  });
  
  const incorrectCount = quizData.length - correctCount;
  const percentage = Math.round((correctCount / quizData.length) * 100);
  
  // Update score display
  document.getElementById('correctCount').textContent = correctCount;
  document.getElementById('incorrectCount').textContent = incorrectCount;
  document.getElementById('totalCount').textContent = quizData.length;
  document.getElementById('scorePercentage').textContent = percentage + '%';
  
  // Animate score ring
  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (percentage / 100) * circumference;
  const scoreRing = document.getElementById('scoreRingProgress');
  setTimeout(() => {
    scoreRing.style.strokeDashoffset = offset;
  }, 100);
  
  // Generate review
  const reviewContainer = document.getElementById('reviewContainer');
  reviewContainer.innerHTML = '';
  
  quizData.forEach((question, index) => {
    const userAnswer = userAnswers[index];
    const isCorrect = userAnswer === question.correctAnswer;
    
    const reviewItem = document.createElement('div');
    reviewItem.className = `review-item ${isCorrect ? 'correct' : 'incorrect'}`;
    
    let optionsHTML = '';
    question.options.forEach(option => {
      let optionClass = 'review-option';
      
      if (option === question.correctAnswer && option === userAnswer) {
        optionClass += ' both-correct';
        optionsHTML += `<div class="${optionClass}">✓ ${option} (Your answer - Correct!)</div>`;
      } else if (option === question.correctAnswer) {
        optionClass += ' correct-answer';
        optionsHTML += `<div class="${optionClass}">✓ ${option} (Correct answer)</div>`;
      } else if (option === userAnswer) {
        optionClass += ' user-answer';
        optionsHTML += `<div class="${optionClass}">✗ ${option} (Your answer)</div>`;
      }
    });
    
    reviewItem.innerHTML = `
      <div class="review-question">
        <span class="review-number">Q${index + 1}.</span>
        <span>${question.question}</span>
      </div>
      <div class="review-options">
        ${optionsHTML || '<div class="review-option">No answer selected</div>'}
      </div>
    `;
    
    reviewContainer.appendChild(reviewItem);
  });
}

// Reset quiz
function resetQuiz() {
  currentQuestionIndex = 0;
  userAnswers = new Array(quizData.length).fill(null);
  showScreen('welcome');
  
  // Reset score ring
  const scoreRing = document.getElementById('scoreRingProgress');
  scoreRing.style.strokeDashoffset = 439.6;
}

// Initialize on page load
init();