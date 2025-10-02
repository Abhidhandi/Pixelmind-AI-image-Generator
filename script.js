// Get DOM elements
const promptInput = document.getElementById('promptInput');
const generateBtn = document.getElementById('generateBtn');
const resultContainer = document.getElementById('resultContainer');
const imagePlaceholder = document.getElementById('imagePlaceholder');
const generatedImage = document.getElementById('generatedImage');
const promptDisplay = document.getElementById('promptDisplay');
const actionButtons = document.getElementById('actionButtons');
const downloadBtn = document.getElementById('downloadBtn');
const newBtn = document.getElementById('newBtn');
const btnText = document.querySelector('.btn-text');
const btnLoading = document.querySelector('.btn-loading');

let currentPrompt = '';

// Event listeners
generateBtn.addEventListener('click', generateImage);
promptInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateImage();
    }
});
downloadBtn.addEventListener('click', downloadImage);
newBtn.addEventListener('click', resetGenerator);

// Main function to generate image
async function generateImage() {
    const prompt = promptInput.value.trim();
    
    if (!prompt) {
        alert('Please enter a description for your image!');
        promptInput.focus();
        return;
    }
    
    currentPrompt = prompt;
    
    // Show loading state
    setLoadingState(true);
    resultContainer.classList.add('show');
    imagePlaceholder.style.display = 'flex';
    generatedImage.style.display = 'none';
    actionButtons.style.display = 'none';
    promptDisplay.textContent = `Prompt: "${prompt}"`;
    
    try {
        // Generate image using Pollinations.ai API
        // This API is free and doesn't require an API key
        const encodedPrompt = encodeURIComponent(prompt);
        const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true`;
        
        // Load the image
        await loadImage(imageUrl);
        
        // Show the generated image
        generatedImage.src = imageUrl;
        imagePlaceholder.style.display = 'none';
        generatedImage.style.display = 'block';
        actionButtons.style.display = 'flex';
        
    } catch (error) {
        console.error('Error generating image:', error);
        alert('Failed to generate image. Please try again!');
        resetGenerator();
    } finally {
        setLoadingState(false);
    }
}

// Helper function to load image and check if it's ready
function loadImage(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Failed to load image'));
        img.src = url;
        
        // Set a timeout in case the image takes too long
        setTimeout(() => reject(new Error('Image load timeout')), 30000);
    });
}

// Set loading state
function setLoadingState(isLoading) {
    generateBtn.disabled = isLoading;
    promptInput.disabled = isLoading;
    
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
    } else {
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
}

// Download image function
async function downloadImage() {
    try {
        const imageUrl = generatedImage.src;
        
        // Fetch the image as a blob
        const response = await fetch(imageUrl);
        const blob = await response.blob();
        
        // Create download link
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        
        // Generate filename from prompt
        const filename = `pixelmind-${currentPrompt.substring(0, 30).replace(/[^a-z0-9]/gi, '-').toLowerCase()}.png`;
        link.download = filename;
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up
        window.URL.revokeObjectURL(url);
        
        console.log('Image downloaded successfully!');
    } catch (error) {
        console.error('Error downloading image:', error);
        alert('Failed to download image. Please try right-clicking and saving the image manually.');
    }
}

// Reset generator for new image
function resetGenerator() {
    promptInput.value = '';
    promptInput.focus();
    generatedImage.style.display = 'none';
    imagePlaceholder.style.display = 'flex';
    actionButtons.style.display = 'none';
    resultContainer.classList.remove('show');
}

// Optional: Add some cool effects
promptInput.addEventListener('focus', () => {
    promptInput.style.transform = 'scale(1.02)';
});

promptInput.addEventListener('blur', () => {
    promptInput.style.transform = 'scale(1)';
});

// Welcome message in console
console.log('%c🎨 PixelMind AI Image Generator', 'font-size: 20px; font-weight: bold; color: #20d4b4;');
console.log('%cPowered by Pollinations.ai', 'font-size: 14px; color: #b0b0b0;');
console.log('%cTip: Try detailed prompts for better results!', 'font-size: 12px; color: #6a6a6a;');