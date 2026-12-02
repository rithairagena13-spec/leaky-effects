# 🌿 Safe Effects Dashboard

A React learning project demonstrating how to use `useEffect` safely through cleanup functions, dependency arrays, event listeners, timers, and asynchronous API requests.

## 📌 About the Project

The **Safe Effects Dashboard** was built as part of the React learning journey to understand how React Effects work and how to prevent common problems such as memory leaks, stale state, unnecessary Effect executions, and outdated API responses.

The project provides interactive examples that demonstrate how to manage side effects correctly in React applications.

## ✨ Features

### 1. One-Second Counter
- Uses `setInterval()` to update the counter every second.
- Uses a functional state updater to prevent stale state.
- Cleans up the interval using `clearInterval()` when the component unmounts.

### 2. Live Window Width
- Tracks the browser window width.
- Updates automatically when the browser is resized.
- Removes the resize event listener during cleanup.

### 3. User Details Fetching
- Fetches user information from JSONPlaceholder.
- Provides loading, success, and error states.
- Uses `AbortController` to cancel outdated requests when the selected user changes.

### 4. Document Title
- Dynamically updates the browser tab title.
- Uses a dependency array to respond to product name changes.
- Restores the previous title during cleanup.

### 5. Room Connection
- Demonstrates how to manage Effect dependencies.
- Creates configuration objects inside the Effect.
- Uses the primitive `roomId` value as its dependency to prevent unnecessary Effect restarts.

### 6. Component Visibility
- Allows users to show and hide the timer and window-width components.
- Demonstrates component mounting and unmounting.
- Makes Effect setup and cleanup behavior easy to observe.

## 🛠️ Technologies Used

- React
- JavaScript (ES6+)
- Vite
- Tailwind CSS utility classes
- CSS
- React Hooks (`useState` and `useEffect`)
- JSONPlaceholder API
- Git and GitHub

## 📂 Project Structure

```text
src/
├── components/
│   └── safe-effects/
│       ├── Timer.jsx
│       ├── WindowWidth.jsx
│       ├── UserDetails.jsx
│       ├── ProductTitle.jsx
│       ├── RoomConnection.jsx
│       └── SafeEffectsDashboard.jsx
│
├── App.css
├── App.jsx
├── index.css
└── main.jsx
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/rithairagena13-spec/leaky-effects.git
```

### 2. Navigate into the project

```bash
cd leaky-effects
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🧠 Key React Concepts Practised

- Effect setup and cleanup.
- Dependency arrays.
- Functional state updates.
- Preventing stale closures.
- Managing event listeners.
- Cleaning up intervals.
- Handling asynchronous requests.
- Cancelling outdated fetch requests.
- Component mounting and unmounting.
- Understanding React StrictMode behavior.

## 🧪 How to Test the Dashboard

1. Allow the counter to increase for a few seconds.
2. Click **Hide Components** and inspect the browser console for cleanup messages.
3. Click **Show Components** and observe the Effects starting again.
4. Resize the browser to test the window-width listener.
5. Quickly switch between users to observe request cancellation.
6. Change the product name and check the browser tab title.
7. Switch between rooms and inspect the console logs.

## 🎯 Learning Objective

The main objective of this project is to develop a strong understanding of React's `useEffect` Hook and learn how to manage side effects responsibly.

By practising cleanup functions and dependency management, developers can build more reliable, predictable, and efficient React applications.

## 👩‍💻 Author

**Ritha Iragena**

Frontend Development Learner

SheCanCODE – Igire Rwanda

---

*Built with React, curiosity, and a commitment to learning.* 🌱