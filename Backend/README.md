# Backend Development

This section introduces server-side JavaScript and the tools used to build backend applications.

The focus is on understanding how JavaScript operates outside the browser, 
how applications interact with the local file system and how external packages extend Node.js functionality.

## Technologies and Topics

### Node.js
- Introduction to Node.js
- JavaScript runtime environment
- Native File System (`fs`) module
- Reading and writing files
- Callbacks and error handling
- Buffers and character encoding

### NPM
- Node Package Manager
- Installing and managing dependencies
- `package.json` and `package-lock.json`
- CommonJS and ES Modules
- Working with external packages

### Express.js and HTTP
- Creating an Express application and starting a local server.
- Defining routes for HTTP methods and URL paths.
- Handling form submissions and parsing URL-encoded request bodies.
- Using middleware for request logging and request processing.
- Sending status codes and responses to API clients.

## Practical Work

### QR Code Generator

A command-line application that accepts a URL, generates a QR code image and saves the original URL in a text file.

**Technologies:** Node.js, JavaScript, NPM, Inquirer, qr-image and the native `fs` module.

## Documentation

- [Node.js](./Node/README.md)
- [NPM](./NPM/README.md)
- [QR Code Generator](./QR-CODE_GEN/README.md)
- [Express Server](./Express%20Server/README.md)
- [HTTP Requests](./HTTP%20requests/README.md)
- [Middleware](./Middleware/README.md)
- [Postman](./Postman/README.md)

## Objective

Build a solid understanding of backend fundamentals and develop the ability to create, 
understand and maintain server-side applications.
