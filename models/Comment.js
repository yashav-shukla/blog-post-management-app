const { DataTypes } = require("sequelize");
const sequelize = require("../utils/db");
const Blog = require("./Blog");

const Comment = sequelize.define("Comment", {
  text: {
    type: DataTypes.STRING,
    allowNull: false,
  },
});

Blog.hasMany(Comment, { onDelete: "CASCADE" });
Comment.belongsTo(Blog);

module.exports = Comment;