// app.js
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const mongoose = require('mongoose');
const uploadFile = require('./services/storage.service'); // your file upload service
const postModel = require('./models/post.models'); // Mongoose post model

const app = express();

// ------------------- MIDDLEWARE ------------------- //
app.use(cors());
app.use(express.json());

// Multer config for single file upload in memory
const upload = multer({ storage: multer.memoryStorage() });

// ------------------- ROUTES ------------------- //

// Create a new post
app.post('/create-post', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No image uploaded" });
        }

        // Upload image using your storage service
        const result = await uploadFile(req.file.buffer);

        // Save post in MongoDB
        const post = await postModel.create({
            image: result.url,
            caption: req.body.caption
        });

        return res.status(200).json({
            message: "Post created successfully",
            post
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});

// Get all posts
app.get('/posts', async (req, res) => {
    try {
        const posts = await postModel.find();
        return res.status(200).json({
            message: "Posts fetched successfully",
            posts
        });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
});

module.exports = app;