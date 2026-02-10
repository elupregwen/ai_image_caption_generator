const apiKeyInput = document.getElementById('api-key');
const imageUpload = document.getElementById('image-upload');
const imagePreview = document.getElementById('image-preview');
const previewSection = document.getElementById('preview-section');
const captionSection = document.getElementById('caption-section');
const captionOutput = document.getElementById('caption-output');
const generateBtn = document.getElementById('generate-btn');
const loading = document.getElementById('loading');

let selectedFile = null;
let imageBase64 = null;

// Load API key from localStorage if available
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

function updateGenerateButtonState() {
    generateBtn.disabled = !selectedFile || !apiKeyInput.value;
}

generateBtn.addEventListener('click', async () => {
    if (!selectedFile || !apiKeyInput.value) {
        captionOutput.textContent = 'Please upload an image and enter your API key.';
        captionSection.classList.remove('hidden');
        return;
    }

    loading.classList.remove('hidden');
    generateBtn.disabled = true;

    try {
        // Convert base64 to base64 string without the data URL prefix
        const base64String = imageBase64.split(',')[1];
        
        // Get image type from the file
        const imageType = selectedFile.type || 'image/jpeg';
        
        const requestBody = {
            contents: [
                {
                    parts: [
                        {
                            text: "Generate a descriptive and engaging caption for this image in 1-2 sentences."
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
        };

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKeyInput.value}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error?.message || `API request failed: ${response.status}`);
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
        generateBtn.disabled = false;
    }
});