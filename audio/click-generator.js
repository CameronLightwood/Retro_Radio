// Generate click sound using Web Audio API
const audioContext = new (window.AudioContext || window.webkitAudioContext)();

function generateClickSound() {
    const duration = 0.05;
    const sampleRate = audioContext.sampleRate;
    const buffer = audioContext.createBuffer(1, duration * sampleRate, sampleRate);
    const data = buffer.getChannelData(0);
    
    for (let i = 0; i < buffer.length; i++) {
        // Create a sharp click sound
        const t = i / sampleRate;
        data[i] = Math.sin(2 * Math.PI * 2000 * t) * Math.exp(-t * 100);
    }
    
    return buffer;
}

function playClickSound() {
    const source = audioContext.createBufferSource();
    const gainNode = audioContext.createGain();
    
    source.buffer = generateClickSound();
    gainNode.gain.value = 0.3;
    
    source.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    source.start(0);
}

// Export for use
window.playClickSound = playClickSound;
