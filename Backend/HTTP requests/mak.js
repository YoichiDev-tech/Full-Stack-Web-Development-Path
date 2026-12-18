import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    // console.log(req.rawHeaders); // log the raw headers of the request to the console
    res.send("<h1>Hello, Cole!</h1>"); // send a response back to the client
});

app.get("/about", (req, res) => {
    res.send("<h1>About Page</h1><p>Hey I'm Cole and working as a server-side developer.</p>"); 
});

app.get("/contact", (req, res) => {
    res.send("<h1>Contact Page</h1>");
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});