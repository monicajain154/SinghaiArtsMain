import { useState } from 'react';
import { speak, stopSpeaking, isSpeaking } from '../utils/speechSynthesis';
import { HiVolumeUp, HiVolumeOff } from 'react-icons/hi';

const VoiceReader = ({ text, label = 'Read Aloud' }) => {
  const [isReading, setIsReading] = useState(false);

  const handleRead = () => {
    if (isSpeaking()) {
      stopSpeaking();
      setIsReading(false);
    } else {
      setIsReading(true);
      speak(text, {
        rate: 0.9,
        pitch: 1.0,
        volume: 1.0,
        onEnd: () => setIsReading(false),
        onError: () => setIsReading(false),
      });
    }
  };

  if (!text || !('speechSynthesis' in window)) {
    return null;
  }

  return (
    <button
      onClick={handleRead}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition ${
        isReading
          ? 'bg-primary-pink text-white'
          : 'bg-light-gray text-text-secondary hover:bg-primary-purple hover:text-white'
      }`}
      title={isReading ? 'Stop reading' : label}
    >
      {isReading ? (
        <>
          <HiVolumeOff className="w-5 h-5" />
          <span>Stop Reading</span>
        </>
      ) : (
        <>
          <HiVolumeUp className="w-5 h-5" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
};

export default VoiceReader;

