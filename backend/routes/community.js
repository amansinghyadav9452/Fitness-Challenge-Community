const express = require("express");

const router = express.Router();

const {

    getPosts,
    createPost,
    deletePost

} = require("../controllers/communityController");

router.get("/posts", getPosts);

router.post("/posts", createPost);

router.delete("/posts/:id", deletePost);

module.exports = router;