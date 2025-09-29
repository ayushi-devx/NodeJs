# Node.js FileSystem Demo 🚀

This is a simple Node.js project demonstrating how to **create and remove a folder** using the `fs` (File System) module and `path`.

## 📂 What it does
- Creates a folder named `Ayushi` inside the project directory.
- Removes the folder using `fs.rmdirSync()`.

## 🛠️ Code Example
```js
const fs = require('fs');
const path = require('path');

const myPath = path.join(__dirname, "Ayushi");
console.log("Current Directory:", __dirname);
console.log("Target Path:", myPath);

// Create folder
// fs.mkdirSync(myPath);

// Remove folder
fs.rmdirSync(myPath);
