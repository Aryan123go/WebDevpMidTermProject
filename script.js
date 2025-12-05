// 1. Select all necessary elements
const buttons = document.querySelectorAll('.soundboard-grid button');
const volumeSlider = document.getElementById('volume');
const muteButton = document.getElementById('mute-button');

// 2. Global object to store Audio instances for easy control
const sounds = {}; 
let isMuted = false;

// 3. Initialize Audio objects for each sound
// The new Audio() Web API creates an HTMLAudioElement.
buttons.forEach(button => {
    const soundName = button.getAttribute('data-sound');
    const audioFilePath = `./audio/${soundName}.mp3`;
    
    // Create an Audio object and store it
    sounds[soundName] = new Audio(audioFilePath);
    
    // Set initial volume
    sounds[soundName].volume = volumeSlider.value;

    // Add click event listener to play the sound
    button.addEventListener('click', () => {
        // Reset the time to 0 before playing so it can be re-triggered quickly
        // even if it's still playing from a previous click.
        sounds[soundName].currentTime = 0; 
        sounds[soundName].play();
    });
});

// 4. Volume Slider Functionality
volumeSlider.addEventListener('input', (event) => {
    const newVolume = parseFloat(event.target.value);
    
    // Update the volume for ALL sound objects
    for (const sound in sounds) {
        sounds[sound].volume = newVolume;
    }

    // If volume is changed, ensure mute button is visually off (if it was active)
    if (newVolume > 0 && isMuted) {
        isMuted = false;
        muteButton.textContent = '🔇 Mute';
        muteButton.classList.remove('active');
    }
});

// 5. Mute Button Functionality
let storedVolume = 0.5; // To store the volume before muting

muteButton.addEventListener('click', () => {
    if (isMuted) {
        // UNMUTE
        isMuted = false;
        muteButton.textContent = '🔇 Mute';
        muteButton.classList.remove('active');
        
        // Restore volume
        volumeSlider.value = storedVolume;
    } else {
        // MUTE
        isMuted = true;
        muteButton.textContent = '🔊 Unmute';
        muteButton.classList.add('active');
        
        // Store current volume before setting to zero
        storedVolume = parseFloat(volumeSlider.value);
        volumeSlider.value = 0; // Move slider to 0
    }

    // Apply the current slider value (either storedVolume or 0) to all audio objects
    for (const sound in sounds) {
        sounds[sound].volume = parseFloat(volumeSlider.value);
    }
});