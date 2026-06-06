const { Blog } = require("../models");

exports.createBlog = async (req, res) => {
  const blog = await Blog.create(req.body);
  res.json(blog);
};

exports.getBlogs = async (req, res) => {
  const blogs = await Blog.findAll();
  res.json(blogs);
};