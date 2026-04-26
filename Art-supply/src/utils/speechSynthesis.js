// Text-to-Speech utility functions

export const speak = (text, options = {}) => {
  if (!('speechSynthesis' in window)) {
    console.warn('Speech Synthesis is not supported in this browser.');
    return;
  }

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  
  // Set options
  utterance.rate = options.rate || 1.0; // Speed (0.1 to 10)
  utterance.pitch = options.pitch || 1.0; // Pitch (0 to 2)
  utterance.volume = options.volume || 1.0; // Volume (0 to 1)
  utterance.lang = options.lang || 'en-US';

  // Event handlers
  utterance.onstart = options.onStart || null;
  utterance.onend = options.onEnd || null;
  utterance.onerror = options.onError || null;

  window.speechSynthesis.speak(utterance);

  return utterance;
};

export const stopSpeaking = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
};

export const pauseSpeaking = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.pause();
  }
};

export const resumeSpeaking = () => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.resume();
  }
};

export const isSpeaking = () => {
  return 'speechSynthesis' in window && window.speechSynthesis.speaking;
};

export const getVoices = () => {
  if (!('speechSynthesis' in window)) {
    return [];
  }
  return window.speechSynthesis.getVoices();
};

