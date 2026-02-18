const express = require('express');
const bodyParser = require('body-parser');
const { message } = require('../../simple-server/user-auth-backend/app/validations/category-validations');
const app = express();
const auth = require('../middleware/auth');

app.post('/api/posts/:postId/comments', auth, async(req, res) => {
    const {content} = req.body;
    try {
   const comments = new Comment({content, author: req.user.userId, post: req.params.postId});
   await comments.save();
   return res.status(201).json({created});
    } catch(err) {
        return res.status(400).json({message: 'comment creation failed', details: err.message});

    }
});

app.get('/api/posts/:postId/comments', auth, async(req, res) => {
    try {
   const comments = await Comment.find({post: req.params.postId}).populate('author', 'name');
   res.json(comments);
    } catch(err) {
        return res.status(500).json({message: "failed to retrieve comment", details: err.message});
    }
})

//pagination
app.post('/api/posts', async(req, res) => {
    const {page = 1, limit = 10} = req.query;
    const skip = (page - 1) * limit;

    try {
     const post = await Post.find().skip(skip).limit(parseInt(limit));
     const total = await Post.countDocument();
     res.json({
        data: posts,
        metaData: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
        }
     });
    } catch(err) {
        return res.status(400).json({message: 'failed to create', details: err.message});
    }
})
