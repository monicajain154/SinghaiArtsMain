import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { HiMicrophone } from "react-icons/hi";
import { MdMicOff } from "react-icons/md";

function VoiceControl() {
    const [text, setText] = useState("");
    const [listening, setListening] = useState(false);
    const [isSupported, setIsSupported] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        // Check if browser supports Speech Recognition
        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;
        setIsSupported(!!SpeechRecognition);
    }, []);

    useEffect(() => {
        if (!isSupported) return;

        const SpeechRecognition =
            window.SpeechRecognition || window.webkitSpeechRecognition;
        const mic = new SpeechRecognition();
        mic.continuous = true;
        mic.interimResults = true;
        mic.lang = "en-US"; // Change to "hi-IN" for Hindi

        mic.onresult = (event) => {
            const transcript = Array.from(event.results)
                .map((result) => result[0].transcript)
                .join("");
            setText(transcript);
        };

        mic.onerror = (event) => {
            console.error("Speech recognition error:", event.error);
            if (event.error === "no-speech") {
                // Auto-restart if no speech detected
                if (listening) {
                    mic.start();
                }
            }
        };

        mic.onend = () => {
            if (listening) {
                mic.start();
            }
        };

        if (listening) {
            mic.start();
        } else {
            mic.stop();
        }

        return () => {
            mic.stop();
        };
    }, [listening, isSupported]);

    // Process voice commands
    useEffect(() => {
        if (!text || !listening) return;

        const command = text.toLowerCase().trim();

        // Navigation commands
        if (command.includes("go home") || command.includes("open home")) {
            navigate("/");
            setText("");
            stopListening();
        } else if (
            command.includes("open shop") ||
            command.includes("go to shop") ||
            command.includes("show products")
        ) {
            navigate("/shop");
            setText("");
            stopListening();
        } else if (
            command.includes("open cart") ||
            command.includes("show cart") ||
            command.includes("go to cart")
        ) {
            navigate("/cart");
            setText("");
            stopListening();
        } else if (
            command.includes("open contact") ||
            command.includes("go to contact")
        ) {
            navigate("/contact");
            setText("");
            stopListening();
        } else if (
            command.includes("open about") ||
            command.includes("go to about")
        ) {
            navigate("/about");
            setText("");
            stopListening();
        } else if (
            command.includes("open blog") ||
            command.includes("go to blog")
        ) {
            navigate("/blog");
            setText("");
            stopListening();
        } else if (
            command.includes("open workshops") ||
            command.includes("go to workshops")
        ) {
            navigate("/workshops");
            setText("");
            stopListening();
        } else if (
            command.includes("open gallery") ||
            command.includes("go to gallery")
        ) {
            navigate("/gallery");
            setText("");
            stopListening();
        } else if (
            command.includes("open offers") ||
            command.includes("show offers")
        ) {
            navigate("/offers");
            setText("");
            stopListening();
        }

        // Search commands
        if (command.includes("search")) {
            const searchTerm = command.replace("search", "").trim();
            if (searchTerm) {
                navigate(`/shop?search=${encodeURIComponent(searchTerm)}`);
                setText("");
                stopListening();
            }
        }
    }, [text, listening, navigate]);

    const startListening = () => {
        if (!isSupported) {
            alert("Speech Recognition is not supported in your browser. Please use Chrome or Edge.");
            return;
        }
        setText("");
        setListening(true);
    };

    const stopListening = () => {
        setListening(false);
        setText("");
    };

    if (!isSupported) {
        return null; // Don't show if not supported
    }

    return (
        <div className="fixed bottom-6 right-6 z-50">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-sm">
                {/* Voice Control Button */}
                <button
                    onClick={listening ? stopListening : startListening}
                    className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${listening
                        ? "bg-red-500 text-white animate-pulse shadow-lg"
                        : "bg-primary-pink text-white hover:bg-pink-600 shadow-md"
                        }`}
                    title={listening ? "Stop listening" : "Start voice control"}
                >
                    {listening ? (
                        <MdMicOff className="w-6 h-6" />
                    ) : (
                        <HiMicrophone className="w-6 h-6" />
                    )}
                </button>

                {/* Status Display */}
                {listening && (
                    <div className="mt-3 text-sm">
                        <p className="text-primary-pink font-semibold mb-1">
                            🎤 Listening...
                        </p>
                        {text && (
                            <p className="text-text-secondary text-xs">
                                You said: <span className="font-medium">{text}</span>
                            </p>
                        )}
                        <p className="text-text-secondary text-xs mt-2">
                            Try: "Go to shop", "Open cart", "Search acrylic paint"
                        </p>
                    </div>
                )}

                {/* Commands List (when not listening) */}
                {!listening && (
                    <div className="mt-3 text-xs text-text-secondary">
                        <p className="font-semibold mb-1">Voice Commands:</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>"Go to shop"</li>
                            <li>"Open cart"</li>
                            <li>"Search [product]"</li>
                            <li>"Go home"</li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
}

export default VoiceControl;

