const apiKeyInput = document.getElementById('api-key');
const captionStyleSelect = document.getElementById('caption-style');
const imageUpload = document.getElementById('image-upload');
const imagePreview = document.getElementById('image-preview');
const previewSection = document.getElementById('preview-section');
const captionSection = document.getElementById('caption-section');
const captionOutput = document.getElementById('caption-output');
const generateBtn = document.getElementById('generate-btn');
const loading = document.getElementById('loading');

let selectedFile = null;
let imageBase64 = null;

// Gemini API configuration
const GEMINI_MODEL = 'gemini-1.5-flash';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta';

const stylePrompts = {
    descriptive: "Generate a clear, descriptive caption for this image in 1-2 sentences.",
    creative: "Generate a creative and poetic caption for this image that evokes emotion. Keep it to 1-2 sentences.",
    professional: "Generate a formal, professional caption for this image suitable for business use. Keep it to 1-2 sentences.",
    casual: "Generate a fun, casual, and friendly caption for this image. Keep it to 1-2 sentences.",
    academic: "Generate an academic and informative caption for this image that could be used in a research or educational context. Keep it to 1-2 sentences."
};

// Load API key from localStorage
window.addEventListener('DOMContentLoaded', () => {
    const savedKey = localStorage.getItem('gemini-api-key');
    if (savedKey) {
        apiKeyInput.value = savedKey;
    }
});

// Save API key to localStorage when changed
apiKeyInput.addEventListener('change', () => {
    if (apiKeyInput.value) {
        localStorage.setItem('gemini-api-key', apiKeyInput.value);
    }
});

function updateGenerateButtonState() {
    generateBtn.disabled = !selectedFile || !apiKeyInput.value;
}

imageUpload.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        selectedFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            imageBase64 = e.target.result;
            imagePreview.src = e.target.result;
            previewSection.classList.remove('hidden');
            updateGenerateButtonState();
        };
        reader.readAsDataURL(file);
    } else {
        selectedFile = null;
        imageBase64 = null;
        previewSection.classList.add('hidden');
        captionSection.classList.add('hidden');
        updateGenerateButtonState();
    }
});

generateBtn.addEventListener('click', async () => {
    if (!selectedFile || !imageBase64) {
        captionOutput.textContent = 'Please upload an image first.';
        captionSection.classList.remove('hidden');
        return;
    }

    if (!apiKeyInput.value) {
        captionOutput.textContent = 'Please enter your Gemini API key.';
        captionSection.classList.remove('hidden');
        return;
    }

    loading.classList.remove('hidden');
    generateBtn.disabled = true;

    try {
        const style = captionStyleSelect.value;
        const stylePrompt = stylePrompts[style];
        const base64String = imageBase64.split(',')[1];
        const imageType = selectedFile.type || 'image/jpeg';
        
        const response = await fetch(`${GEMINI_API_URL}/models/${GEMINI_MODEL}:generateContent?key=${apiKeyInput.value}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: stylePrompt
                            },
                            {
                                inline_data: {
                                    mime_type: imageType,
                                    data: base64String
                                }
                            }
                        ]
                    }
                ]
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `API error: ${response.status}`);
        }

        const result = await response.json();
        const caption = result.candidates?.[0]?.content?.parts?.[0]?.text || 'No caption generated';

        captionOutput.textContent = caption;
        captionSection.classList.remove('hidden');
    } catch (error) {
        console.error('Error generating caption:', error);
        captionOutput.textContent = `Error: ${error.message || 'Failed to generate caption. Please check your API key and try again.'}`;
        captionSection.classList.remove('hidden');
    } finally {
        loading.classList.add('hidden');
        updateGenerateButtonState();
    }
});