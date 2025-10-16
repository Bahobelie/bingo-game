import { Howl } from 'howler';

class AudioManager {
    constructor() {
        this.sounds = {
            numberCall: new Howl({
                src: ['/sounds/number-call.mp3'], // You'll need to add this file
                volume: 0.7
            }),
            bingo: new Howl({
                src: ['/sounds/bingo.mp3'],
                volume: 1.0
            }),
            click: new Howl({
                src: ['/sounds/click.mp3'],
                volume: 0.3
            })
        };

        this.speechEnabled = 'speechSynthesis' in window;
    }

    // Speak number with text-to-speech
    speakNumber(number) {
        if (!this.speechEnabled) return;

        const speech = new SpeechSynthesisUtterance();
        speech.text = `Number ${number}`;
        speech.rate = 0.9;
        speech.pitch = 1.2;
        speech.volume = 1;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
    }

    // Speak BINGO with excitement
    speakBingo() {
        if (!this.speechEnabled) return;

        const speech = new SpeechSynthesisUtterance();
        speech.text = "BINGO! Congratulations!";
        speech.rate = 1.1;
        speech.pitch = 1.5;
        speech.volume = 1;

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
    }

    playSound(soundName) {
        if (this.sounds[soundName]) {
            this.sounds[soundName].play();
        }
    }

    // Stop all sounds
    stopAll() {
        Object.values(this.sounds).forEach(sound => sound.stop());
        window.speechSynthesis.cancel();
    }
}

export const audioManager = new AudioManager();