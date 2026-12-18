import express from "express";
const app = express(); // create an instance of the Express application
const port = 3000; // define the port number to listen on

app.listen(port, () => { // start the server and listen on the defined port
  console.log(`Server is running on port ${port}`); // log a message to the console when the server is running
});