# Freelance Income & Project Tracker 🚀

A minimal, high-impact dark-mode dashboard built for freelancers to track active client contracts, platform pipelines, and real-world revenue metrics at a single glance.

---

## 💎 Key Features

*   **Platform Tagging:** Automatic visual color coding for **Upwork**, **Fiverr**, and **LinkedIn** contracts.
*   **Live Financial Math:** Instantly sums up your total project budgets the microsecond a contract is added or removed.
*   **Local Storage Persistence:** Keeps your logged projects permanently saved in the browser memory so data isn't lost on reload.
*   **Defensive Code Architecture:** Fully sanitized inputs to prevent text breakages and security injection bugs.

---

## 🛠️ Code Breakdown & Architecture

This project was engineered completely from scratch using **pure Vanilla Web Technologies** to prove mastery of programming fundamentals before relying on frameworks like React.

### 1. Semantic HTML5
*   Zero tag soup. Uses clean, structural layouts (`<main>`, `<header>`, `<section>`) for optimized browser rendering and readability.

### 2. Design Token CSS3
*   Built entirely on a central system token palette using CSS Variables (`:root`).
*   Implements smooth transitions and glassmorphism styling (`backdrop-filter`) for a premium layout finish.

### 3. State-Driven JavaScript
*   **Data-First Approach:** The user interface is completely decoupled from element scraping. The entire app relies on a single underlying Array of Objects (`[{ id, title, budget, platform }]`). 
*   When data shifts, the UI engine instantly redraws the container box automatically.
*   **Performance Optimization:** Uses **Event Delegation** by hooking a single master event listener to the parent list box rather than attaching individual sensors to every new row, saving vital browser memory.

---

## 🚀 How To Run Local Pass

1. Clone or download this repository.
2. Open the directory inside Visual Studio Code.
3. Click **"Go Live"** using the VS Code Live Server extension to view it running instantly in your browser.