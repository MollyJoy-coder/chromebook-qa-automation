# Chromebook QA Automation Workspace 🚀

A robust, self-contained End-to-End (E2E) automated testing suite built entirely within a ChromeOS Linux development environment using **Cypress** and **Node.js**.

## 📌 Project Overview
This repository showcases an isolated, resilient automation setup engineered on a Chromebook. To bypass external network dependencies and live website loading latencies, the suite dynamically injects a local mock HTML/CSS web application directly into the Cypress runtime to execute functional test verifications.

## 🛠️ Tech Stack & Environment
* **Operating System:** ChromeOS (Debian Linux Container)
* **Testing Framework:** Cypress v15+
* **Runtime Environment:** Node.js v22
* **Scripting Language:** JavaScript (ES6)
* **IDE:** Visual Studio Code

## 🧪 Automated Test Coverage
The test script (`cypress/e2e/spec.cy.js`) executes a full user journey simulation:
1. **Component Initialization:** Renders a clean local task-management workspace layout.
2. **User Interaction Simulation:** Automatically focuses on the input bar, types a new data string, and triggers a click event.
3. **Data State Validation:** Asserts that the task successfully mounts to the DOM.
4. **Functional State Progression:** Clicks the toggle checkbox to mark the task complete.
5. **Visual Regression Check:** Verifies the element automatically transitions to the `.completed` UI state.

## 🚀 How to Run This Locally
To spin up this automation engine on your own machine:

1. Clone this repository:
   ```bash
   git clone https://github.com
   ```
2. Navigate into the directory and install dependencies:
   ```bash
   cd chromebook-qa-automation && npm install
   ```
3. Open the interactive Cypress Test Runner:
   ```bash
   npx cypress open
   ```
