# AI Image Caption Generator

A simple, completely **client-side** web app that generates captions for images using Google's Gemini AI.

## Features

- ✨ **Zero server needed** — runs entirely in your browser
- 🎨 Upload images and get AI-generated captions
- 🎯 Choose from 5 different caption styles:
  - **Descriptive**: Clear, informative descriptions
  - **Creative & Poetic**: Emotional and artistic captions
  - **Professional**: Formal, business-suitable captions
  - **Casual & Fun**: Friendly, entertaining captions
  - **Academic**: Detailed, educational captions
- 💾 Your API key is saved locally in your browser (never sent anywhere but to Google)
- 💰 **Completely free** — use Google's free Gemini API tier

## Setup

### Prerequisites
- A web browser (Chrome, Firefox, Safari, Edge, etc.)
- A free Google Gemini API key from [ai.google.dev](https://ai.google.dev) (no credit card needed)

### Installation

1. Clone or download this project

2. Open `index.html` in your browser (that's it! No installation needed)

3. Get your free API key:
   - Go to [ai.google.dev](https://ai.google.dev)
   - Click "Get API Key" → "Create API Key in new project"
   - Copy your key
   - Paste it into the app

## Usage

1. Enter your free Gemini API key (saved in your browser for future visits)
2. Upload an image
3. Select your preferred caption style
4. Click "Generate Caption"
5. Watch as the AI generates a caption based on your chosen style!

## API Costs

- **Free tier**: 15 requests per minute
- **No credit card** needed to get started
- **Always free** for personal use
- Perfect for testing and small-scale use

## How It Works

- Everything runs in your browser — no server needed
- Images are sent directly to Google's Gemini API
- Your API key and images never touch any intermediate server
- Gemini analyzes the image and generates a caption
- The result is displayed in your browser

## Security

- Your API key is stored **only** in your browser's local storage
- Images are **never** stored or logged anywhere
- No data is sent to any server except Google's API
- You have full control over your API key and data

## Technical Stack

- **Frontend**: HTML, CSS (Tailwind), JavaScript
- **AI Model**: Google Gemini 1.5 Flash
- **No backend, no database, no dependencies needed**

## License

MIT
