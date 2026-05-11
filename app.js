require("dotenv").config();

const express = require("express");
const app = express();

const sendEmail = require("./controllers/send_email");

// error handler
const notFoundMiddleware = require("./middleware/not_found");
const errorHandlerMiddleware = require("./middleware/error_handler");

app.use(express.json());

// routes
app.get("/", (req, res) => {
  res.send("<h1>Email Project</h1> <a href='/send'>send email</a>");
});

app.get("/send", sendEmail)

app.use(notFoundMiddleware);
app.use(errorHandlerMiddleware);

const port = process.env.PORT || 3000;

const start = async () => {
  try {
    app.listen(port, () =>
      console.log(`Server is listening on port ${port}...`),
    );
  } catch (error) {
    console.log(error);
  }
};

start();
