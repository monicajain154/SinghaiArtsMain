# Voice Control Guide

## Overview

The VoiceControl component provides hands-free navigation and search functionality using voice commands. It appears as a floating button in the bottom-right corner of all pages.

## How to Use

### 1. Start Voice Control

Click the microphone button (bottom-right corner) to start listening.

### 2. Available Voice Commands

#### Navigation Commands
- **"Go home"** or **"Open home"** → Navigate to homepage
- **"Open shop"** or **"Go to shop"** or **"Show products"** → Navigate to shop page
- **"Open cart"** or **"Show cart"** → Navigate to cart page
- **"Open contact"** → Navigate to contact page
- **"Open about"** → Navigate to about page
- **"Open blog"** → Navigate to blog page
- **"Open workshops"** → Navigate to workshops page
- **"Open gallery"** → Navigate to gallery page
- **"Open offers"** → Navigate to offers page

#### Search Commands
- **"Search [product name]"** → Search for products
  - Example: "Search acrylic paint"
  - Example: "Search brushes"
  - Example: "Search canvas"

### 3. Stop Listening

Click the microphone button again (it will turn red and pulse) to stop listening.

## Visual Feedback

- **Pink button** = Ready to listen
- **Red pulsing button** = Currently listening
- **Text display** = Shows what you said
- **Command hints** = Shows available commands when not listening

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome | ✅ Best |
| Edge | ✅ Good |
| Firefox | ❌ Not supported |
| Safari | ⚠️ Limited support |

## Requirements

- **HTTPS** required for production (works on localhost for development)
- **Microphone permissions** must be granted
- **Modern browser** (Chrome/Edge recommended)

## Example Usage Flow

1. User clicks microphone button
2. Button turns red and starts pulsing
3. User says: **"Open shop"**
4. App navigates to `/shop`
5. Voice control stops automatically

## Customization

### Change Language

Edit `src/components/VoiceControl.jsx`:

```javascript
mic.lang = "hi-IN"; // Hindi
mic.lang = "es-ES"; // Spanish
mic.lang = "fr-FR"; // French
```

### Add Custom Commands

Edit the `useEffect` hook in `VoiceControl.jsx`:

```javascript
useEffect(() => {
  if (!text || !listening) return;
  
  const command = text.toLowerCase().trim();
  
  // Add your custom command
  if (command.includes("your custom command")) {
    // Your action here
    navigate("/your-route");
    setText("");
    stopListening();
  }
}, [text, listening, navigate]);
```

## Troubleshooting

### Microphone Not Working

1. **Check browser permissions**: Ensure microphone access is granted
2. **Use HTTPS**: Speech Recognition requires HTTPS (or localhost)
3. **Check browser support**: Use Chrome or Edge for best results
4. **Check console**: Look for errors in browser console

### Commands Not Working

1. **Speak clearly**: Ensure you're speaking clearly and close to the microphone
2. **Check command format**: Use exact phrases like "Open shop" or "Go to cart"
3. **Wait for recognition**: Give it a moment to process your speech
4. **Try again**: Sometimes you may need to repeat the command

### Component Not Showing

- The component only shows if Speech Recognition is supported
- Check if you're using Chrome or Edge browser
- Component is hidden on unsupported browsers

## Technical Details

### Component Location
- File: `src/components/VoiceControl.jsx`
- Added to: `src/components/Layout.jsx` (appears on all pages)

### How It Works

1. Uses Web Speech API (`SpeechRecognition`)
2. Listens continuously when activated
3. Processes transcript in real-time
4. Matches commands using string matching
5. Executes navigation/search actions
6. Auto-stops after command execution

## Future Enhancements

Possible additions:
- Voice commands for adding to cart
- Voice commands for filtering products
- Multi-language support toggle
- Voice feedback (text-to-speech confirmation)
- Custom command configuration panel

