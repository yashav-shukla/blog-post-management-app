const express = require("express");
const router = express.Router();
const { addComment, getComments } = require("../controllers/commentController");

router.post("/", addComment);
router.get("/:blogId", getComments);

module.exports = router;