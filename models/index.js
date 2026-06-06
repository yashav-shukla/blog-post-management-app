const sequelize = require("../utils/db");
const Blog = require("./Blog");
const Comment = require("./Comment");

const syncDB = async () => {
  await sequelize.sync({ alter: true });
  console.log("Database synced 🚀");
};

module.exports = { Blog, Comment, syncDB };