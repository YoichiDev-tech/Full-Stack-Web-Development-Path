import express from "express";
import {dirname} from "path"; // dirname is used to get the directory name of the current module
import {fileURLToPath} from "url"; // fileURLToPath is used to convert a file URL to a path
import BodyParser from "body-parser"; // BodyParser is used to parse incoming request bodies in a middleware before the handlers 
// available under the req.body property
const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(BodyParser.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

app.post("/submit", (req, res) => {
    console.log(req.body); // Log the form data to the console
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});