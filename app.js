const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const { syncDB } = require("./models");

const blogRoutes = require("./routes/blogRoutes");
const commentRoutes = require("./routes/commentRoutes");

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public"));

app.use("/api/blogs", blogRoutes);
app.use("/api/comments", commentRoutes);

syncDB();

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});