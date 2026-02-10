const express = require('express');
const path = require('path');
require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json({ limit: '50mb' }));
app.use(express.static(path.join(__dirname)));

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const stylePrompts = {
    descriptive: "Generate a clear, descriptive caption for this image in 1-2 sentences.",
    creative: "Generate a creative and poetic caption for this image that evokes emotion. Keep it to 1-2 sentences.",
    professional: "Generate a formal, professional caption for this image suitable for business use. Keep it to 1-2 sentences.",
    casual: "Generate a fun, casual, and friendly caption for this image. Keep it to 1-2 sentences.",
    academic: "Generate an academic and informative caption for this image that could be used in a research or educational context. Keep it to 1-2 sentences."
};

// API endpoint for caption generation
app.post('/api/generate-caption', async (req, res) => {
    try {
        const { image, mimeType, style } = req.body;

        if (!image) {
            return res.status(400).json({ error: 'No image provided' });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({ error: 'API key not configured on server' });
        }

        const stylePrompt = stylePrompts[style] || stylePrompts.descriptive;

        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

        const response = await model.generateContent([
            {
                text: stylePrompt
            },
            {
                inlineData: {
                    mimeType: mimeType,
                    data: image
                }
            }
        ]);

        const caption = response.response.text();

        res.json({ caption });
    } catch (error) {
        console.error('Error generating caption:', error);
        res.status(500).json({
            error: error.message || 'Failed to generate caption'
        });
    }
});

app.listen(PORT, () => {
    console.log(`AI Image Caption Generator running on http://localhost:${PORT}`);
    console.log('Make sure GEMINI_API_KEY is set in your .env file');
});
