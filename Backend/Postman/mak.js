import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("<h1>Home Page</h1>");
});

app.post("/register", (req, res) => {
    res.sendStatus(201); // send a 201 created status code back to the client
});

app.put("/users/Cole", (req, res) => {
    res.sendStatus(200); // send a 200 OK status code back to the client
});

app.patch("/users/Cole", (req, res) => {
    res.sendStatus(200); // send a 200 OK status code back to the client
});

app.delete("/users/Cole", (req, res) => {
    res.sendStatus(204); // send a 204 No content status code back to the client
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});