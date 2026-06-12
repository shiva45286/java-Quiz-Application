# ☕ JavaQuiz — Interactive Java Quiz Application
### Final Year Project | Web Application

---

## 📋 Project Overview

JavaQuiz is a fully interactive web-based quiz application designed to test and reinforce Java programming knowledge. The application features a modern dark-themed UI, timed questions, instant feedback with explanations, and a competitive leaderboard system.

---

## 🎯 Features

| Feature | Description |
|---|---|
| 5 Quiz Categories | Java Basics, OOP, Collections, Exception Handling, Multithreading |
| 40 Questions | 8 questions per category across Easy, Medium, Hard difficulty |
| Timed Questions | 30-second countdown per question with visual warning |
| Speed Bonus | Faster correct answers earn more points |
| Instant Feedback | Correct/wrong highlighting + full explanation |
| Leaderboard | Top 10 scores saved with localStorage |
| Progress Tracking | Category completion % and score tracking |
| Responsive Design | Works on desktop, tablet, and mobile |
| Keyboard Support | Keyboard shortcuts (1-4 for options, Enter for next) |
| No Backend Needed | Pure HTML/CSS/JavaScript — runs in any browser |

---

## 📁 Project Structure

```
java-quiz-app/
│
├── index.html              # Main application page
│
├── css/
│   └── style.css           # Complete stylesheet (dark theme)
│
├── js/
│   └── app.js              # Application logic (quiz engine, leaderboard)
│
├── data/
│   └── questions.js        # All quiz questions and answers
│
└── README.md               # This file
```

---

## 🚀 How to Run

### Option 1: Open Directly (Simplest)
1. Extract the ZIP file
2. Open `index.html` in any modern web browser (Chrome, Firefox, Edge, Safari)
3. No installation or server required!

### Option 2: Local Development Server
```bash
# Using Python
cd java-quiz-app
python -m http.server 8080
# Visit: http://localhost:8080

# Using Node.js (npx)
npx serve .
# Visit the URL shown in terminal

# Using VS Code
# Install "Live Server" extension → Right-click index.html → "Open with Live Server"
```

---

## 📚 Quiz Categories

### 1. ☕ Java Basics
- Variable declaration and data types
- Primitive types vs Objects
- JVM, JRE, JDK concepts
- Operators and expressions
- String operations

### 2. 🧩 OOP Concepts
- Encapsulation, Inheritance, Polymorphism, Abstraction
- Method overloading vs overriding
- Abstract classes vs Interfaces
- Access modifiers
- super and this keywords

### 3. 📦 Collections & Generics
- List, Set, Map interfaces
- ArrayList, LinkedList, HashMap, TreeMap
- Generics and type parameters
- Iterator pattern
- Thread-safe collections

### 4. ⚠️ Exception Handling
- Checked vs Unchecked exceptions
- try-catch-finally blocks
- Custom exceptions
- Exception hierarchy (Throwable)
- throw vs throws

### 5. 🔄 Multithreading
- Thread creation methods
- Thread lifecycle and states
- Synchronization and locks
- Deadlock concepts
- volatile keyword and visibility
- ExecutorService and thread pools

---

## 🏆 Scoring System

| Action | Points |
|---|---|
| Correct Answer | 10 pts base |
| Speed Bonus | +1 pt per 3 seconds remaining |
| Wrong Answer | 0 pts |
| Time Up | 0 pts |

Maximum per question: 10 + (30/3) = **20 points**  
Maximum total per category (8 questions): **160 points**

---

## 💻 Technologies Used

| Technology | Usage |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Styling, animations, CSS variables, Grid/Flexbox |
| Vanilla JavaScript | Quiz logic, DOM manipulation, localStorage |
| Google Fonts | JetBrains Mono + Inter typefaces |
| localStorage API | Score persistence across sessions |

---

## 🎨 Design Highlights

- **Dark theme** with a Java-orange accent color (`#E8A020`)
- **JetBrains Mono** font for code-like elements
- **Subtle grid background** for depth
- **Glassmorphism header** with backdrop blur
- **Animated transitions** and micro-interactions
- **WCAG-friendly** focus states and keyboard navigation
- **Reduced motion** media query respected

---

## 📱 Browser Compatibility

| Browser | Support |
|---|---|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Edge 90+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Mobile Chrome | ✅ Full |
| Mobile Safari | ✅ Full |

---

## 🔧 Customization

### Adding New Questions
Edit `data/questions.js` and add to the relevant category's `questions` array:
```javascript
{
  id: 9,
  question: "Your question here?",
  options: ["Option A", "Option B", "Option C", "Option D"],
  answer: 0,  // index of correct option (0-3)
  explanation: "Explanation shown after answering.",
  difficulty: "Easy"  // "Easy", "Medium", or "Hard"
}
```

### Adding New Categories
Add a new object to the `categories` array in `data/questions.js`:
```javascript
{
  id: "streams",
  name: "Java Streams",
  icon: "🌊",
  color: "#0EA5E9",
  description: "Java 8 Stream API",
  questions: [...]
}
```

### Changing Timer Duration
In `js/app.js`, update:
```javascript
const QUESTION_TIME = 30; // change to any value in seconds
```

---

## 📝 Academic Information

**Project Type:** Final Year Project — Web Application  
**Subject:** Java Programming / Web Technologies  
**Tech Stack:** HTML5, CSS3, Vanilla JavaScript  
**Total Questions:** 40 (8 per category)  
**Difficulty Levels:** Easy, Medium, Hard  

---

## 👨‍💻 Developer Notes

- All quiz data is stored in `data/questions.js` for easy modification
- Score and leaderboard data persists in browser `localStorage`
- The app is fully client-side — no server, database, or API keys required
- CSS custom properties (variables) make theming straightforward
- The quiz engine is extensible — add categories without touching core logic

---

*JavaQuiz — Built to make Java learning interactive and competitive.*
