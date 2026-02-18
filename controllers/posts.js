const express = require('express');
const bodyParser = require('body-parser');
const { message } = require('../../simple-server/user-auth-backend/app/validations/category-validations');
const app = express();
const auth = require('../middleware/auth');

app.post('/api/posts', auth, async(req, res) => {
   const {title, content} = req.body;
   try {
    const post = new Post({title, content, author: req.user.userId});
    await post.save();
    res.status(201).json(post);
   } catch(err) {
    res.status(400).json({error: 'Post creation failed', details: err.message});
   }
});

app.get('/api/posts', auth, async(req, res) => {
    try {
     const posts = await Post.find().populate('author', 'name');
     res.json(posts);
    } catch(err) {
      res.status(500).json({error: 'Failed to retrieve post', details: err.message});
    }
})

app.put('/api/posts/:id', auth, async(req, res) => {
    try {
    const posts = await Post.findByIdAndUpdate(req.params.id, req.body, {new:true, runValidators: true});
    if(!posts) {
        return res.status(404).json({message: 'posts not found'});
    }
    res.json(posts);

    } catch(err) {
         res.status(400).json({error: 'Post update failed', details: err.message});
    }
});

app.delete('/api/posts/:id', auth, async(req, res) => {
    try {
       const posts = await Post.findByIdAndDelete(req.params.id, req.body, {new:true, runValidators: true});
    if(!posts) {
        return res.status(404).json({message: 'posts not found'});
    }
    res.json(posts);
    } catch(err) {
         res.status(400).json({error: 'Post deleted', details: err.message});
    }
})