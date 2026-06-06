const { Comment } = require("../models");

exports.addComment = async (req, res) => {
  const comment = await Comment.create(req.body);
  res.json(comment);
};

exports.getComments = async (req, res) => {
  const comments = await Comment.findAll({
    where: { BlogId: req.params.blogId },
  });
  res.json(comments);
};