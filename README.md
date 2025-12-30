# Node.js Fundamentals 🚀

This repository contains a collection of code examples and notes demonstrating the **core building blocks** and internal architecture of Node.js. It serves as a practical guide to understanding how Node.js works under the hood.

## 📂 Repository Structure

The project is organized by key concepts. Each folder focuses on a specific topic:

| Directory | Description |
|-----------|-------------|
| **`/async-await`** | Modern asynchronous programming using `async`/`await`. |
| **`/callbacks`** | Understanding the traditional callback pattern and handling callback hell. |
| **`/promises`** | Managing asynchronous operations with Promises. |
| **`/event-emitter`** | Implementation of Node.js' core Event-Driven Architecture. |
| **`/file-system`** | Reading, writing, and manipulating files using the `fs` module. |
| **`/http-module`** | Creating raw HTTP servers and handling requests/responses without frameworks. |
| **`/path-module`** | Working with file and directory paths effectively. |
| **`/node-module-system`** | Deep dive into CommonJS, exports, and `require`. |
| **`/node-package-manager`** | Basics of NPM and dependency management. |
| **`/hello-world-node`** | Entry level setup and basic execution. |

## 🛠️ Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (LTS version recommended)

### Installation

1.  Clone the repository:
    ```bash
    git clone [https://github.com/m2rtyaman/nodejs-fundamentals.git](https://github.com/m2rtyaman/nodejs-fundamentals.git)
    ```

2.  Navigate to the project directory:
    ```bash
    cd nodejs-fundamentals
    ```

3.  (Optional) If a specific folder has dependencies, navigate to it and install them:
    ```bash
    cd node-package-manager
    npm install
    ```

## 🚀 Usage

To run any example, navigate to the specific folder and execute the file using Node:

```bash
# Example: Running an HTTP server example
cd http-module
node app.js