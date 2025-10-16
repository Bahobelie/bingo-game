// src/utils/speech.js
export class NumberAnnouncer {
    constructor() {
        this.speechEnabled = 'speechSynthesis' in window;
        this.voices = [];
        this.selectedVoice = null;

        if (this.speechEnabled) {
            this.loadVoices();
        }
    }

    loadVoices() {
        // Load available voices
        this.voices = window.speechSynthesis.getVoices();

        // Prefer female voices for better clarity
        this.selectedVoice = this.voices.find(voice =>
            voice.name.includes('Female') ||
            voice.name.includes('Karen') || // Australian English female
            voice.name.includes('Samantha') // US English female
        ) || this.voices[0];
    }

    speakNumber(number) {
        if (!this.speechEnabled) return;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance();

        // More natural announcement
        if (number <= 15) {
            speech.text = `B... ${number}`;
        } else if (number <= 30) {
            speech.text = `I... ${number}`;
        } else if (number <= 45) {
            speech.text = `N... ${number}`;
        } else if (number <= 60) {
            speech.text = `G... ${number}`;
        } else {
            speech.text = `O... ${number}`;
        }

        speech.volume = 1;
        speech.rate = 0.8; // Slower for clarity
        speech.pitch = 1.1;

        if (this.selectedVoice) {
            speech.voice = this.selectedVoice;
        }

        window.speechSynthesis.speak(speech);
    }

    speakBingo() {
        if (!this.speechEnabled) return;

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance();
        speech.text = "BINGO! We have a winner! Congratulations!";
        speech.volume = 1;
        speech.rate = 1.0;
        speech.pitch = 1.3; // Higher pitch for excitement

        if (this.selectedVoice) {
            speech.voice = this.selectedVoice;
        }

        window.speechSynthesis.speak(speech);
    }

    stop() {
        window.speechSynthesis.cancel();
    }
}

export const numberAnnouncer = new NumberAnnouncer();