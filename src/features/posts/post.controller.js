import Post from "./post.schema.js";

// GET ALL POSTS
const getAllPost = async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("userId", "name email")
      .populate("likes", "name");

    res.status(200).json({
      message: "Posts fetched successfully",
      posts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE POST
const createPost = async (req, res) => {
  try {
    const { userId, caption, imageURL } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    if (!caption && !imageURL) {
      return res.status(400).json({
        message: "Either caption or imageURL is required",
      });
    }

    const post = await Post.create({
      userId,
      caption,
      imageURL,
    });

    res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: error.message });
  }
};

// UPDATE POST
const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const { caption, imageURL } = req.body;

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (caption !== undefined) post.caption = caption;
    if (imageURL !== undefined) post.imageURL = imageURL;

    if (!post.caption && !post.imageURL) {
      return res.status(400).json({
        message: "Either caption or imageURL must exist",
      });
    }

    await post.save();

    res.status(200).json({
      message: "Post updated successfully",
      post,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE POST
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;

    const post = await Post.findByIdAndDelete(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    res.status(200).json({
      message: "Post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// LIKE / UNLIKE POST
const likedPost = async (req, res) => {
  try {
    const { id } = req.params; // postId
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ message: "userId is required" });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // STEP 1: Check if userId exists in likes array
    const exists = post.likes.some(
      (uid) => uid.toString() === userId.toString()
    );

    if (!exists) {
      // STEP 2: If NOT exist → ADD
      post.likes.push(userId);
    } else {
      // STEP 3: If exist → REMOVE ONLY MATCHING ID
      post.likes = post.likes.filter(
        (uid) => uid.toString() !== userId.toString()
      );
    }

    await post.save();

    res.status(200).json({
      message: exists ? "Post unliked" : "Post liked",
      likesCount: post.likes.length,
      likes: post.likes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// COMMENT ON POST
const commentOnPost = async (req, res) => {
  try {
    const { id } = req.params; // postId
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.comments.push({ text });

    await post.save();

    res.status(200).json({
      message: "Comment added successfully",
      comments: post.comments,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export {
  getAllPost,
  createPost,
  updatePost,
  deletePost,
  likedPost,
  commentOnPost,
};
