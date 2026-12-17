# Defuse or Die 💣

<div align="center">

**A two-player cooperative bomb-defusal game inspired by [Keep Talking and Nobody Explodes](https://keeptalkinggame.com/).**

One player defuses the bomb by interacting with different components, while the other reads the manual and communicates instructions before time runs out.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

</div>

---

## 🎮 Gameplay Preview

<div align="center">
  <img src="previews/demo.gif" alt="Defuse or Die Gameplay Demo" width="85%" />
</div>

## 📖 About

**Defuse or Die** is a two-player cooperative bomb-defusal game where players must work together to defuse a bomb under time pressure.

Inspired by the communication-based gameplay of *Keep Talking and Nobody Explodes*, the game assigns two different roles:

- **Defuser** – Interacts with the bomb and solves its modules.
- **Manual Reader** – Reads the manual and communicates the correct instructions to the Defuser.

Players must communicate effectively, identify bomb components, and coordinate their actions to prevent an explosion.

## ✨ Features

- **Two-Player Cooperative Gameplay** – Two players work together, each taking on a different role.
- **Interactive Bomb Components** – Interact with different components to complete instructions.
- **Countdown Timer** – Complete the required tasks before time runs out.
- **Code-Based Instructions** – Follow instructions associated with different codes.
- **Conditional Challenges** – Some instructions depend on the timer or serial number.
- **Progress Tracking** – Track progress while completing bomb-defusal tasks.
- **Audio Feedback** – Sound effects provide feedback during gameplay.
- **Win and Lose Conditions** – Successfully defuse the bomb or face the consequences.

## 🕹️ How to Play

1. Start a game with another player.
2. Assign the roles: Defuser and Manual Reader.
3. The Defuser examines the bomb while the Manual Reader reads the instructions.
4. Identify the required bomb components.
5. Communicate the instructions and perform the correct actions.
6. Pay attention to conditions such as the timer and serial number.
7. Complete the tasks before the countdown reaches zero.

**Communication and careful coordination are essential.**

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Building the user interface |
| TypeScript | Type-safe application logic |
| Vite | Development server and build tool |
| CSS3 | Styling and layout |
| HTML5 | Application structure |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)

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

5. Open the local URL shown in your terminal, usually:

   ```text
   http://localhost:5173
   ```

### Build for Production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 📁 Project Structure

```text
defuse-or-die/
├── public/
│   └── ...
├── previews/
│   ├── demo.gif
│   └── gameplay.png
├── src/
│   ├── components/
│   ├── logic/
│   ├── module/
│   ├── pages/
│   └── utils/
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## 🎓 Project Background

This project was developed as a university project to explore interactive game development, application logic, and cooperative gameplay.

It provided practical experience with React, TypeScript, component-based development, and implementing game mechanics in a browser-based application.

---

<div align="center">

**Defuse the bomb. Work together. Don't let time run out. 💣**

</div>
