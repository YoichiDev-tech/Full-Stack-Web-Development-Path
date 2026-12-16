# Node.js

This section introduces Node.js and its core functionality, including working with the native File System (`fs`) module.

## Topics Covered

### Introduction to Node.js
Understanding Node.js as a JavaScript runtime environment that allows JavaScript to execute outside the browser.

### File System Module (`fs`)
Using the native Node.js `fs` module to interact with files on the local system.

The exercises cover:

- `fs.writeFile()` — creating a file and writing content to it.
- `fs.readFile()` — reading the contents of an existing file.
- Error-first callback pattern — handling errors through callback functions.
- UTF-8 encoding — reading file contents as a human-readable string.
- Buffers — understanding how file data is returned when an encoding is not specified.

## Practical Exercises

### 1. Writing to a File
Creating `message.txt` and writing a message to it.

### 2. Reading a File
Reading the saved message using UTF-8 encoding and displaying its contents in the terminal.

### 3. Reading Without Encoding
Reading the same file without specifying an encoding to observe the Buffer returned by Node.js.

## Technologies

- JavaScript
- Node.js
- Native `fs` module