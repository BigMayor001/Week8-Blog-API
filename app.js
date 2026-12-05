require('dotenv').config();
const express = require('express');
const mongoose = require("mongoose");
const connectDB =  require('./database/connectDB.js');
const cors = require('cors');
const app = express();
const RequestLogger = require('./middlewares/logger.js');
const errorHandler = require('./middlewares/errorhandler.js');

connectDB();

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Week 9 Blog API  Project",
    status: "API is running",
    endpoints: {
      signup: "POST /api/auth/signup",
      login: "POST /api/auth/login",
      getArticles: "GET /api/articles",
      createArticle: "POST /api/articles",
      search: "GET /api/articles/search?q="
    }
  });
});

app.use(cors('*'));

app.use(RequestLogger);

app.use(express.json());

app.use("/auth", require("./routes/user.route.js"));
app.use("/api/", require("./routes/article.route.js"));

app.use(errorHandler);

const PORT = process.env.PORT;

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });