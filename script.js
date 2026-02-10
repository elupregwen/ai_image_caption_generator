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

imageUpload.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (file) {
        selectedFile = file;
        const reader = new FileReader();
        reader.onload = (e) => {
            imageBase64 = e.target.result;
            imagePreview.src = e.target.result;
            previewSection.classList.remove('hidden');
            generateBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    } else {
        selectedFile = null;
        imageBase64 = null;
        previewSection.classList.add('hidden');
        captionSection.classList.add('hidden');
        generateBtn.disabled = true;
    }
});

generateBtn.addEventListener('click', async () => {
    if (!selectedFile || !imageBase64) {
        captionOutput.textContent = 'Please upload an image first.';
        captionSection.classList.remove('hidden');
        return;
    }

    loading.classList.remove('hidden');
    generateBtn.disabled = true;

    try {
        const style = captionStyleSelect.value;
        const base64String = imageBase64.split(',')[1];
        
        // Get image type from the file
        const imageType = selectedFile.type || 'image/jpeg';
        
        const response = await fetch('/api/generate-caption', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                image: base64String,
                mimeType: imageType,
                style: style
            })
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || `Server error: ${response.status}`);
        }

        const result = await response.json();
        const caption = result.caption || 'No caption generated';

        captionOutput.textContent = caption;
        captionSection.classList.remove('hidden');
    } catch (error) {
        console.error('Error generating caption:', error);
        captionOutput.textContent = `Error: ${error.message || 'Failed to generate caption. Please try again.'}`;
        captionSection.classList.remove('hidden');
    } finally {
        loading.classList.add('hidden');
        generateBtn.disabled = false;
    }
});