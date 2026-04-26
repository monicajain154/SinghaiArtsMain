# Web Speech API Guide

This guide explains how to use the Web Speech API in this project.

## Overview

The Web Speech API consists of two main parts:

1. **Speech Recognition (Speech-to-Text)** - Converts spoken words to text
2. **Speech Synthesis (Text-to-Speech)** - Converts text to spoken words

## Browser Support

- **Speech Recognition**: Chrome, Edge, Safari (iOS 14.5+)
- **Speech Synthesis**: All modern browsers

⚠️ **Note**: Speech Recognition requires HTTPS (or localhost) to work.

## Implementation

### 1. Speech Recognition Hook (`useSpeechRecognition`)

Located in `src/hooks/useSpeechRecognition.js`

**Usage Example:**

```javascript
import useSpeechRecognition from "../hooks/useSpeechRecognition";

function MyComponent() {
  const {
    isListening,
    transcript,
    error,
    startListening,
    stopListening,
    clearTranscript,
    isSupported,
  } = useSpeechRecognition();

  return (
    <div>
      {isSupported ? (
        <>
          <button onClick={isListening ? stopListening : startListening}>
            {isListening ? "Stop" : "Start"} Listening
          </button>
          {transcript && <p>You said: {transcript}</p>}
        </>
      ) : (
        <p>Speech Recognition not supported</p>
      )}
    </div>
  );
}
```

**Hook Returns:**

- `isListening` - Boolean indicating if currently listening
- `transcript` - String of recognized speech
- `error` - Error message if any
- `startListening()` - Start speech recognition
- `stopListening()` - Stop speech recognition
- `clearTranscript()` - Clear the transcript
- `isSupported` - Boolean indicating browser support

### 2. Speech Synthesis Utilities (`speechSynthesis.js`)

Located in `src/utils/speechSynthesis.js`

**Usage Examples:**

```javascript
import {
  speak,
  stopSpeaking,
  pauseSpeaking,
  resumeSpeaking,
} from "../utils/speechSynthesis";

// Basic usage
speak("Hello, welcome to Singhai Art's!");

// With options
speak("Product added to cart", {
  rate: 1.2, // Speed (0.1 to 10)
  pitch: 1.0, // Pitch (0 to 2)
  volume: 1.0, // Volume (0 to 1)
  lang: "en-US", // Language
  onStart: () => console.log("Started speaking"),
  onEnd: () => console.log("Finished speaking"),
  onError: (e) => console.error("Error:", e),
});

// Control functions
stopSpeaking(); // Stop current speech
pauseSpeaking(); // Pause current speech
resumeSpeaking(); // Resume paused speech
```

## Current Implementation

### Voice Search in Shop Page

The Shop page (`src/pages/Shop.jsx`) includes voice search functionality:

1. Click the microphone icon in the search input
2. Speak your search term
3. The search automatically updates with your spoken words
4. Click again to stop listening

**Features:**

- Visual feedback when listening (pulsing red microphone)
- Auto-stops after 3 seconds of silence
- Shows transcript of what you said
- Error handling for unsupported browsers

## Use Cases

### 1. Voice Search

```javascript
// Already implemented in Shop.jsx
// Users can search products by voice
```

### 2. Product Description Reading

```javascript
import { speak } from "../utils/speechSynthesis";

function ProductDetail({ product }) {
  const readDescription = () => {
    speak(product.description, {
      rate: 0.9,
      onEnd: () => console.log("Finished reading"),
    });
  };

  return <button onClick={readDescription}>🔊 Read Description</button>;
}
```

### 3. Accessibility Features

```javascript
// Announce page changes
speak("Navigated to cart page");

// Read form labels
speak("Enter your name in the name field");
```

### 4. Voice Commands

```javascript
const { transcript } = useSpeechRecognition();

useEffect(() => {
  if (transcript.toLowerCase().includes("add to cart")) {
    // Add product to cart
  }
  if (transcript.toLowerCase().includes("go to shop")) {
    navigate("/shop");
  }
}, [transcript]);
```

## Customization

### Change Language

In `useSpeechRecognition.js`:

```javascript
recognition.lang = "hi-IN"; // Hindi
recognition.lang = "es-ES"; // Spanish
recognition.lang = "fr-FR"; // French
```

### Adjust Speech Settings

```javascript
speak("Text", {
  rate: 1.5, // Faster speech
  pitch: 1.2, // Higher pitch
  volume: 0.8, // Lower volume
});
```

## Troubleshooting

### Speech Recognition Not Working

1. Ensure you're on HTTPS or localhost
2. Check browser support (Chrome/Edge recommended)
3. Grant microphone permissions when prompted
4. Check browser console for errors

### Speech Synthesis Not Working

1. Check browser support (all modern browsers support it)
2. Ensure text is not empty
3. Check browser console for errors

## Best Practices

1. **Always check for support** before using Speech API
2. **Request permissions** gracefully
3. **Provide visual feedback** when listening/speaking
4. **Handle errors** appropriately
5. **Stop listening** when component unmounts
6. **Use appropriate language** settings
7. **Test on multiple browsers**

## Example: Complete Voice Search Component

```javascript
import { useState, useEffect } from "react";
import useSpeechRecognition from "../hooks/useSpeechRecognition";
import { HiMicrophone } from "react-icons/hi";

function VoiceSearch({ onSearch }) {
  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    isSupported,
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript && !isListening) {
      onSearch(transcript);
    }
  }, [transcript, isListening, onSearch]);

  if (!isSupported) return null;

  return (
    <button
      onClick={isListening ? stopListening : startListening}
      className={isListening ? "listening" : ""}
    >
      <HiMicrophone />
      {isListening ? "Stop" : "Start"} Voice Search
    </button>
  );
}
```

## Resources

- [MDN Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Speech Recognition API](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition)
- [Speech Synthesis API](https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesis)
