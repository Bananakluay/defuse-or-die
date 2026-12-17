 <div align="center">

# Defuse or Die 💣

**A browser-based bomb-defusal puzzle game built with React and TypeScript.**

Inspired by [Keep Talking and Nobody Explodes](https://keeptalkinggame.com/).

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)

<br />

<img src="previews/demo.gif" alt="Defuse or Die Gameplay Demo" width="80%" />

*Can you defuse the bomb before time runs out?*

</div>

---

## Overview

Defuse or Die is a single-player browser-based puzzle game where players must solve a series of bomb-defusal challenges under a time limit.

Players interact with different bomb components, follow specific instructions, and complete each challenge while avoiding mistakes. Every decision matters as the countdown continues.

## Features

- **Interactive Bomb Components** — Cut wires, operate switches, pull fuses, and interact with electronic components.
- **Countdown Timer** — Race against time to complete all required challenges.
- **Code-Based Instructions** — Follow instructions associated with different bomb codes.
- **Conditional Challenges** — Complete actions based on timer conditions and Serial Number requirements.
- **Progress Tracking** — Track completed challenges throughout the game.
- **Audio Feedback** — Sound effects for interactions, warnings, and game outcomes.
- **Win and Lose Conditions** — Defuse the bomb to win or fail if time runs out or too many mistakes are made.

## How to Play

1. Start a new game.
2. Inspect the bomb and identify its components.
3. Check the bomb code and read the corresponding instructions in the manual.
4. Perform the required actions in the correct order.
5. Complete all challenges before the countdown reaches zero.
6. Avoid making too many mistakes and defuse the bomb!

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface and reusable components |
| TypeScript | Implementing type-safe game logic |
| CSS3 | Styling, layout, and animations |
| Vite | Development server and build tooling |

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Bananakluay/defuse-or-die.git
   ```

2. Navigate to the project directory:

   ```bash
   cd defuse-or-die
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal (usually `http://localhost:5173`).

## Project Structure

```text
defuse-or-die/
├── public/
├── previews/
│   ├── demo.gif
│   └── gameplay.png
├── src/
│   ├── components/
│   ├── pages/
│   └── ...
├── index.html
├── package.json
└── vite.config.ts
```

---

<div align="center">

**Defuse the bomb. Beat the clock.**

</div>
