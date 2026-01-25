const imageUpload = document.getElementById('image-upload');
const imagePreview = document.getElementById('image-preview');
const previewSection = document.getElementById('preview-section');
const captionSection = document.getElementById('caption-section');
const captionOutput = document.getElementById('caption-output');
const generateBtn = document.getElementById('generate-btn');
const loading = document.getElementById('loading');

let selectedFile = null;

// Replace 'YOUR_HF_TOKEN' with your actual Hugging Face API token
const HF_TOKEN = 'YOUR_HF_TOKEN';

imageUpload.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        selectedFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            previewSection.classList.remove('hidden');
            generateBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    } else {
        selectedFile = null;
        previewSection.classList.add('hidden');
        captionSection.classList.add('hidden');
        generateBtn.disabled = true;
    }
});

generateBtn.addEventListener('click', async () => {
    if (!selectedFile) return;

    loading.classList.remove('hidden');
    generateBtn.disabled = true;

    try {
        const response = await fetch('https://api-inference.huggingface.co/models/Salesforce/blip-image-captioning-base', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${HF_TOKEN}`
            },
            body: selectedFile
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const result = await response.json();
        const caption = result[0]?.generated_text || 'No caption generated';

        captionOutput.textContent = caption;
        captionSection.classList.remove('hidden');
    } catch (error) {
        console.error('Error generating caption:', error);
        captionOutput.textContent = 'Error generating caption. Please try again.';
        captionSection.classList.remove('hidden');
    } finally {
        loading.classList.add('hidden');
        generateBtn.disabled = false;
    }
});