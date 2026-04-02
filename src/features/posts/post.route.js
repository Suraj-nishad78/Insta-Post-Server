import express from "express";

import * as postCntrl from "./post.controller.js";

const router = express.Router();

router.get("/AllPosts", postCntrl.getAllPost);
router.post("/create", postCntrl.createPost);
router.put("/update/:id", postCntrl.updatePost);
router.delete("/delete/:id", postCntrl.deletePost);
router.put("/like/:id", postCntrl.likedPost);
router.post("/comment/:id", postCntrl.commentOnPost);

export default router;
