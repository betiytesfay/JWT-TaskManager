const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const router = require('./router/router.js');

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());
app.get("/", (req, res) => {
  res.send("JWT Task Manager API is running ");
});


app.use("/", router);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res
    .status(err.status || 500)
    .json({ message: err.message || "internal server error!" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("mongoDB connected successfully!");
    console.log(`PORT:${port}`);
    console.log(`mongoDB uri: ${process.env.MONGO_URI}`);
    console.log(`JWT :${process.env.JWT_SECRET}`);

    app.listen(port, () => {
      console.log(`server is running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("DB connection faild!", err);
  });