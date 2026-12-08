// WRITING TASKS
export const writingTasks = [
  {
    id: "w1",
    title: "WRITING TASK 2",
    time: "You should spend about 40 minutes on this task.",
    intro: "Write about the following topic:",
    topic: "A person's worth nowadays seems to be judged according to social status and material possessions. Old-fashioned values, such as honour, kindness and trust, no longer seem important.",
    question: "To what extent do you agree or disagree with this opinion?",
    instruction: "Give reasons for your answer and include any relevant examples from your own knowledge or experience.",
    minWords: "Write at least 250 words."
  }
];

// READING TASKS
export const readingTasks = [
  {
    id: "r1",
    title: "Diagram label completion",
    subtitle: "(Questions 6 – 8)",
    instruction: "Label the tunnels on the diagram below using words from the box. Write your answers in boxes 6-8 on your answer sheet.",
    diagramImage: "/express-reading.png", // Позже заменим на настоящую схему
    questions: [
      { id: "q6", num: 6, label: "compat" },
      { id: "q7", num: 7, label: "tunnel" },
      { id: "q8", num: 8, label: "depth" }
    ]
  }
];

// LISTENING TASKS
export const listeningTasks = [
  {
    id: "l1",
    title: "Multiple choice",
    subtitle: "(Questions 9 and 10)",
    instruction: "Choose the correct letter, A, B or C.",
    audioUrl: "/audio/task1.mp3", // Позже добавим реальное аудио
    questions: [
      {
        id: "q9",
        num: 9,
        question: "Type of insurance chosen",
        options: [
          { letter: "A", text: "Economy" },
          { letter: "B", text: "Standard" },
          { letter: "C", text: "Premium" }
        ]
      }
    ]
  }
];

// SPEAKING TASKS
export const speakingTasks = [
  {
    id: "s1",
    title: "Part 2: Individual long turn",
    topic: "Describe something you own which is very important to you.",
    bullets: [
      "where you got it from",
      "how long you have had it",
      "what you use it for",
      "and explain why it is important to you."
    ],
    instruction: "You will have to talk about the topic for 1 to 2 minutes. You have one minute to think about what you're going to say. You can make some notes to help you if you wish."
  }
];