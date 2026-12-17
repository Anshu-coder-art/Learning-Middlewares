const express = require("express");
const app = express();
const ExpressError = require("./ExpressError");
// app.use((req, res, next) => {
//   console.log("Hi, I am 1st middlewares");
//   next();
// });

// app.use((req, res, next) => {
//   console.log("Hi, I am 2nd middlewares");
//   next();
// });

// app.use((req, res, next) => {
//   req.responseTime = new Date(Date.now()).toString();
//   console.log(req.method, req.path, req.responseTime, req.hostname);
//   next();
// });

const checkToken = (req, res, next) => {
  let { token } = req.query;
  if (token == "giveaccess") {
    next();
  }
  throw new ExpressError(401, "ACCESS DENIED!");
};
app.use("/err", (req, res, next) => {
  abcd = abcd;
});

// app.use((req, res) => {
//   res.status(404).send("Page not found");
// });

app.use("/api", checkToken, (req, res) => {
  res.send("data");
});

app.get("/", (req, res) => {
  res.send("Hi, I am root");
});

app.get("/random", (req, res) => {
  res.send("Hi, I am random page");
});
app.use((err, req, res, next) => {
  let { status = 500, message = "Some Error Occured" } = err;
  res.status(status).send(message);
});

app.listen(8080, () => {
  console.log("server is listening to port 8080");
});
