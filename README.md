# 🍄 Mario Pyramid Builder (CS50x Final Project)

#### 🎥 Video Demo:  <URL HERE>

This project demonstrates how a simple programming concept can be expanded into a fully interactive web application using modern web technologies.

---

## 📌 Project Description
Mario Pyramid Builder is a web-based version of the classic CS50 “Mario (more)” problem.
Instead of printing pyramids in the terminal, this project renders a **dynamic, interactive double pyramid** in the browser using HTML, CSS, and JavaScript.

The application allows users to input a height and visually generate a pyramid that follows the exact CS50 specification:
- Right-aligned left pyramid
- Fixed 2-block gap
- Left-aligned right pyramid

---

## 🎯 Features

- ✅ Interactive height input (1–20)
- ✅ Double pyramid (CS50 exact spec)
- ✅ Multiple block styles:
  - Brick
  - Coin
  - Classic
- ✅ Smooth block animation
- ✅ Clean and responsive UI

---

## 🧠 How It Works

The pyramid is generated using JavaScript loops:

- Each row is created dynamically using DOM elements
- Invisible blocks are used to align the left pyramid
- A fixed gap of 2 blocks separates both pyramids
- Blocks are styled using CSS classes

### Pyramid Logic
For each row `i`:
- Left spaces = `height - i`
- Left blocks = `i`
- Gap = `2`
- Right blocks = `i`

---

## 🏗️ Project Structure

```
project-mario/
│
├── index.html    # Structure of the web
├── style.css     # Styling, layout, and animations
└── script.js     # Pyramid logic and interactivity
└── README.md     # Project documentation
```
---

## 🚀 How to Run

1. Download or clone this project
2. Open the folder
3. Double-click `index.html`
   OR open it in your browser

No installation required.

---

## 💡 Design Decisions

- **Web-based UI**: Improves user experience over terminal output
- **Div-based blocks**: Allows visual representation instead of text
- **CSS classes**: Makes styling flexible and reusable
- **Helper function (`createBlock`)**: Keeps JavaScript clean and modular
- **Animation**: Enhances interactivity and visual appeal

---

## 🔍 Challenges Faced

- Aligning the pyramid correctly using invisible blocks
- Maintaining consistent spacing across different heights
- Implementing smooth animations without breaking layout

---

## 📈 Possible Improvements

- Add slider for real-time height adjustment
- Toggle between single and double pyramid
- Export pyramid as an image
- Add sound effects (e.g., Mario coin sound)
- Store user preferences

---

## 📚 What I Learned

- DOM manipulation in JavaScript
- Translating console logic into visual UI
- Structuring a small web application
- Improving user interaction and experience

---

## 🙌 Acknowledgment

This project is inspired by the **CS50x Mario problem set**, reimagined as a modern web application.

---

## 📬 Author
Samuel Emmanuel
