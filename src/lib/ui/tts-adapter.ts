/**
 * TTS Adapter
 * Singleton untuk mengelola pembacaan teks menggunakan Web Speech API.
 * Menangani race condition inisialisasi suara browser.
 */

class TTSAdapter {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private voices: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = this.loadVoices.bind(this);
      }
    }
  }

  private loadVoices() {
    if (this.synth) {
      this.voices = this.synth.getVoices();
    }
  }

  speak(text: string, rate: number = 1.0, onEnd?: () => void) {
    if (!this.synth) return;

    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Prioritaskan suara Bahasa Indonesia
    const idVoice = this.voices.find((v) => 
      v.lang.toLowerCase().includes("id-id") || 
      v.lang.toLowerCase().includes("id_id")
    );
    
    if (idVoice) {
      utterance.voice = idVoice;
    }

    utterance.rate = rate;
    utterance.onend = () => {
      if (onEnd) onEnd();
      this.currentUtterance = null;
    };
    
    utterance.onerror = (event) => {
      console.error("TTS Error:", event);
      if (onEnd) onEnd();
      this.currentUtterance = null;
    };

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  isSpeaking() {
    return this.synth?.speaking || false;
  }
}

export const tts = new TTSAdapter();