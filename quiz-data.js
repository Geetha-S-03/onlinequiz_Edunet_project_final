// ===== quiz-data.js =====
// All quiz questions organised by subject > quiz number

const QUIZ_DATA = {
  Mathematics: {
    1: [
      { q: "What is 2 + 2?",          options: ["2","3","4","5"],           answer: "4",         type: "single" },
      { q: "What is 10 ÷ 2?",         options: ["3","4","5","6"],           answer: "5",         type: "single" },
      { q: "What is 7 × 8?",          options: ["54","56","58","64"],       answer: "56",        type: "single" },
      { q: "Square root of 144?",     options: ["10","11","12","13"],       answer: "12",        type: "single" },
      { q: "What is 15% of 200?",     options: ["25","30","35","40"],       answer: "30",        type: "single" },
    ],
    2: [
      { q: "What is 3³?",             options: ["9","18","27","81"],        answer: "27",        type: "single" },
      { q: "Solve: 5x = 25, x = ?",   options: ["3","4","5","6"],          answer: "5",         type: "single" },
      { q: "What is π (approx)?",     options: ["3.14","2.72","1.41","1.73"], answer: "3.14",   type: "single" },
      { q: "12² = ?",                 options: ["124","134","144","154"],   answer: "144",       type: "single" },
      { q: "LCM of 4 and 6?",        options: ["8","10","12","24"],        answer: "12",        type: "single" },
    ],
  },
  Science: {
    1: [
      { q: "Select all gases:",       options: ["Oxygen","Gold","Carbon Dioxide","Helium"], answer: ["Oxygen","Carbon Dioxide","Helium"], type: "multi" },
      { q: "Water boils at?",         options: ["80°C","90°C","100°C","110°C"],             answer: "100°C",    type: "single" },
      { q: "Chemical symbol of gold?",options: ["Go","Gd","Au","Ag"],                       answer: "Au",       type: "single" },
      { q: "How many bones in adult human body?", options: ["196","206","216","226"],        answer: "206",      type: "single" },
      { q: "Select all planets:",     options: ["Earth","Sun","Mars","Moon"],               answer: ["Earth","Mars"], type: "multi" },
    ],
    2: [
      { q: "Speed of light (approx)?",options: ["3×10⁶ m/s","3×10⁸ m/s","3×10¹⁰ m/s","3×10⁴ m/s"], answer: "3×10⁸ m/s", type: "single" },
      { q: "Photosynthesis takes place in?", options: ["Nucleus","Mitochondria","Chloroplast","Ribosome"], answer: "Chloroplast", type: "single" },
      { q: "Select all noble gases:", options: ["Helium","Oxygen","Argon","Nitrogen"],      answer: ["Helium","Argon"], type: "multi" },
      { q: "SI unit of force?",       options: ["Watt","Joule","Newton","Pascal"],          answer: "Newton",   type: "single" },
      { q: "DNA stands for?",         options: ["DeoxyriboNucleic Acid","DiNitrogen Acid","DualNucleic Acid","None"], answer: "DeoxyriboNucleic Acid", type: "single" },
    ],
  },
  "Computer Science": {
    1: [
      { q: "HTML stands for?",        options: ["HyperText Markup Language","HighText Markup Language","HyperText Machine Language","None"], answer: "HyperText Markup Language", type: "single" },
      { q: "CSS is used for?",        options: ["Logic","Styling","Database","Networking"],  answer: "Styling",  type: "single" },
      { q: "Which is a JS framework?",options: ["Django","Laravel","React","Flask"],         answer: "React",    type: "single" },
      { q: "Select all front-end languages:", options: ["HTML","CSS","SQL","JavaScript"],   answer: ["HTML","CSS","JavaScript"], type: "multi" },
      { q: "Binary of 5?",            options: ["101","110","100","111"],                   answer: "101",      type: "single" },
    ],
    2: [
      { q: "Which sorting has O(n log n) average?", options: ["Bubble","Selection","Quick","Insertion"], answer: "Quick", type: "single" },
      { q: "HTTP status 404 means?",  options: ["Server Error","Not Found","Redirect","OK"],             answer: "Not Found", type: "single" },
      { q: "Select OOP principles:", options: ["Encapsulation","Compilation","Inheritance","Linking"],   answer: ["Encapsulation","Inheritance"], type: "multi" },
      { q: "RAM is?",                 options: ["Read-Only","Volatile","Non-volatile","Permanent"],      answer: "Volatile",  type: "single" },
      { q: "Who created Linux kernel?",options: ["Bill Gates","Linus Torvalds","Steve Jobs","Dennis Ritchie"], answer: "Linus Torvalds", type: "single" },
    ],
  },
};

// Expose to global scope
window.QUIZ_DATA = QUIZ_DATA;
