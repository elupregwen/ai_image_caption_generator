# AI Image Caption Generator

A simple web app that generates captions for images using Google's Gemini AI.

## Features

- Upload images and get AI-generated captions
- Choose from 5 different caption styles:
  - **Descriptive**: Clear, informative descriptions
  - **Creative & Poetic**: Emotional and artistic captions
  - **Professional**: Formal, business-suitable captions
  - **Casual & Fun**: Friendly, entertaining captions
  - **Academic**: Detailed, educational captions

## Setup

### Prerequisites
- Node.js (v14 or higher)
- A free Google Gemini API key from [ai.google.dev](https://ai.google.dev)

### Installation

1. Clone or download this project

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the project root and add your API key:
```
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
```

Get your free API key at: https://ai.google.dev

4. Start the server:
```bash
npm start
```

5. Open your browser and go to:
```
http://localhost:3000
```

## Usage

1. Upload an image
2. Select your preferred caption style
3. Click "Generate Caption"
4. Watch as the AI generates a caption based on your chosen style!

## Development

For development with auto-restart on file changes:
```bash
npm run dev
```

This requires `nodemon` to be installed (included in devDependencies).

## How It Works

- The frontend sends the image to the backend server
- The backend uses Google's Gemini 1.5 Flash model to analyze the image
- The API key is kept secure on the backend (never exposed to the browser)
- The generated caption is returned to the frontend and displayed

## Technical Stack

- **Frontend**: HTML, CSS (Tailwind), JavaScript
- **Backend**: Node.js, Express.js
- **AI Model**: Google Gemini 1.5 Flash
- **Storage**: In-memory (no database required)

## License

MIT
