import { Howl } from 'howler';

// Amharic number pronunciations 1-75
const AMHARIC_NUMBERS = {
    1: "አንድ", 2: "ሁለት", 3: "ሶስት", 4: "አራት", 5: "አምስት",
    6: "ስድስት", 7: "ሰባት", 8: "ስምንት", 9: "ዘጠኝ", 10: "አስር",
    11: "አስራ አንድ", 12: "አስራ ሁለት", 13: "አስራ ሶስት", 14: "አስራ አራት", 15: "አስራ አምስት",
    16: "አስራ ስድስት", 17: "አስራ ሰባት", 18: "አስራ ስምንት", 19: "አስራ ዘጠኝ", 20: "ሃያ",
    21: "ሃያ አንድ", 22: "ሃያ ሁለት", 23: "ሃያ ሶስት", 24: "ሃያ አራት", 25: "ሃያ አምስት",
    26: "ሃያ ስድስት", 27: "ሃያ ሰባት", 28: "ሃያ ስምንት", 29: "ሃያ ዘጠኝ", 30: "ሰላሳ",
    31: "ሰላሳ አንድ", 32: "ሰላሳ ሁለት", 33: "ሰላሳ ሶስት", 34: "ሰላሳ አራት", 35: "ሰላሳ አምስት",
    36: "ሰላሳ ስድስት", 37: "ሰላሳ ሰባት", 38: "ሰላሳ ስምንት", 39: "ሰላሳ ዘጠኝ", 40: "አርባ",
    41: "አርባ አንድ", 42: "አርባ ሁለት", 43: "አርባ ሶስት", 44: "አርባ አራት", 45: "አርባ አምስት",
    46: "አርባ ስድስት", 47: "አርባ ሰባት", 48: "አርባ ስምንት", 49: "አርባ ዘጠኝ", 50: "ሃምሳ",
    51: "ሃምሳ አንድ", 52: "ሃምሳ ሁለት", 53: "ሃምሳ ሶስት", 54: "ሃምሳ አራት", 55: "ሃምሳ አምስት",
    56: "ሃምሳ ስድስት", 57: "ሃምሳ ሰባት", 58: "ሃምሳ ስምንት", 59: "ሃምሳ ዘጠኝ", 60: "ስልሳ",
    61: "ስልሳ አንድ", 62: "ስልሳ ሁለት", 63: "ስልሳ ሶስት", 64: "ስልሳ አራት", 65: "ስልሳ አምስት",
    66: "ስልሳ ስድስት", 67: "ስልሳ ሰባት", 68: "ስልሳ ስምንት", 69: "ስልሳ ዘጠኝ", 70: "ሰባ",
    71: "ሰባ አንድ", 72: "ሰባ ሁለት", 73: "ሰባ ሶስት", 74: "ሰባ አራት", 75: "ሰባ አምስት"
};

class AmharicAudioManager {
    constructor() {
        this.speechEnabled = 'speechSynthesis' in window;
        this.audioEnabled = true;

        // Traditional Ethiopian sounds
        this.sounds = {
            kebero: new Howl({
                src: ['/sounds/kebero.mp3'], // Traditional drum
                volume: 0.7
            }),
            click: new Howl({
                src: ['/sounds/click.mp3'],
                volume: 0.3
            }),
            sistrum: new Howl({
                src: ['/sounds/sistrum.mp3'], // Traditional instrument
                volume: 0.5
            })
        };
    }

    // Get Amharic pronunciation for numbers
    getAmharicNumber(number) {
        if (AMHARIC_NUMBERS[number]) {
            return AMHARIC_NUMBERS[number];
        }
        return number.toString();
    }

    // Speak number in Amharic with text-to-speech
    speakAmharicNumber(number) {
        if (!this.speechEnabled || !this.audioEnabled) return;

        const amharicWord = this.getAmharicNumber(number);
        const speech = new SpeechSynthesisUtterance();

        // Announce with BINGO column in Amharic
        let columnText = "";
        if (number <= 15) columnText = "ቢ";
        else if (number <= 30) columnText = "አይ";
        else if (number <= 45) columnText = "ኤን";
        else if (number <= 60) columnText = "ጂ";
        else columnText = "ኦ";

        speech.text = `${columnText}... ${amharicWord}`;
        speech.volume = 1;
        speech.rate = 0.8;
        speech.pitch = 1.0;

        // Try to get Amharic voice if available
        const voices = window.speechSynthesis.getVoices();
        const amharicVoice = voices.find(voice =>
            voice.lang.includes('am-') ||
            voice.lang.includes('ethi') ||
            voice.name.toLowerCase().includes('amharic')
        );

        if (amharicVoice) {
            speech.voice = amharicVoice;
            speech.lang = 'am-ET';
        }

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);
    }

    // Amharic celebration
    speakAmharicBingo() {
        if (!this.speechEnabled || !this.audioEnabled) return;

        const speech = new SpeechSynthesisUtterance();
        speech.text = "ቢንጎ! አሸንደዋል! እንኳን ደስ አለዎት!";
        speech.volume = 1;
        speech.rate = 1.0;
        speech.pitch = 1.2;

        const voices = window.speechSynthesis.getVoices();
        const amharicVoice = voices.find(voice => voice.lang.includes('am-'));
        if (amharicVoice) {
            speech.voice = amharicVoice;
            speech.lang = 'am-ET';
        }

        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(speech);

        // Play celebration sounds
        this.playKeberoSound();
        this.playSistrumSound();
    }

    playKeberoSound() {
        if (this.sounds.kebero) {
            this.sounds.kebero.play();
        }
    }

    playSistrumSound() {
        if (this.sounds.sistrum) {
            this.sounds.sistrum.play();
        }
    }

    playClickSound() {
        if (this.sounds.click) {
            this.sounds.click.play();
        }
    }

    toggleAudio() {
        this.audioEnabled = !this.audioEnabled;
        if (!this.audioEnabled) {
            this.stopAll();
        }
        return this.audioEnabled;
    }

    stopAll() {
        window.speechSynthesis.cancel();
        Object.values(this.sounds).forEach(sound => sound.stop());
    }
}

export const amharicAudio = new AmharicAudioManager();