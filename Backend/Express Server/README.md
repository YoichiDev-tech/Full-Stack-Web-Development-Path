# Express Server

This exercise introduces Express and how to start a basic server with Node.js. The application listens on port `3000`.

## Run

From this directory, install dependencies and start the server:

```bash
npm install
node mak.js
```

The terminal reports when the server is running. Stop it with `Ctrl+C`.

## Implementation

- `mak.js` imports Express, creates the application and starts listening on port `3000`.
- `package.json` sets `"type": "module"` so the code can use `import` statements, and lists Express as a dependency.
- There are no routes yet. This exercise focuses on starting the server; route handling is covered in the [HTTP Requests exercise](../HTTP%20requests/README.md).
