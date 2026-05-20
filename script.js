const text = document.getElementById("textToConvert");
const convertBtn = document.getElementById("convertBtn");
const error = document.querySelector('.error-para');

convertBtn.addEventListener('click', function () {
    const speechSynth = window.speechSynthesis;
    const enteredText = text.value.trim();

    // Prevent clicking again if it's already speaking
    if (speechSynth.speaking) {
        return; 
    }

    // Handle empty text area
    if (!enteredText.length) {
        error.textContent = "Nothing to Convert! Enter text in the text area.";
        return;
    }

    // Clear error and initialize speech
    error.textContent = "";
    const newUtter = new SpeechSynthesisUtterance(enteredText);
    
    // Change button text when speech starts
    newUtter.onstart = () => {
        convertBtn.textContent = "Sound is Playing...";
    };

    // Revert button text when speech finishes dynamically
    newUtter.onend = () => {
        convertBtn.textContent = "Play Converted Sound";
    };

    // Play the speech
    speechSynth.speak(newUtter);
});