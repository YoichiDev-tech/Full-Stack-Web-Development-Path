import express from "express";

const app = express();
const port = 3000;

function logger(req, res, next) {
  console.log(`Method requested: ${req.method}`);
  console.log(`URL requested: ${req.url}`);
  next();
}

app.use(logger);


app.get("/", (req, res) => {
  res.send("Hello, Cole!");
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});