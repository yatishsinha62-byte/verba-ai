import { useState } from "react";
import { translateText } from "../api/gemini";
import "../Styles/Translator.css";

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const [sourceLanguage, setSourceLanguage] = useState("English");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);

  const languages = [
    "English",
    "Hindi",
    "French",
    "Spanish",
    "German",
    "Bengali",
    "Tamil",
    "Telugu",
    "Marathi",
    "Gujarati",
    "Punjabi",
    "Japanese",
    "Korean",
  ];

  const handleTranslate = async () => {
    if (!text.trim()) {
      alert("Please enter some text.");
      return;
    }

    setLoading(true);

    try {
      const result = await translateText(
        text,
        language
      );

      setTranslatedText(result);
    } catch (error) {
      console.error(error);
      setTranslatedText(
        "Translation failed. Please check your API key."
      );
    }

    setLoading(false);
  };

  // Copy translation
  const copyTranslation = () => {
    if (!translatedText) return;

    navigator.clipboard.writeText(translatedText);
    alert("Translation copied!");
  };

  // Clear
  const clearText = () => {
    setText("");
    setTranslatedText("");
  };

  // Speak translation
  const speakTranslation = () => {
    if (!translatedText) return;

    const speech = new SpeechSynthesisUtterance(
      translatedText
    );

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(speech);
  };

  // Stop speaking
  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
  };

  // Voice input
  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Voice input is not supported in this browser."
      );
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = "en-US";

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {
      const voiceText =
        event.results[0][0].transcript;

      setText(voiceText);
    };

    recognition.onerror = (error) => {
      console.error("Voice error:", error);
      setListening(false);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  // Swap languages
  const swapLanguages = () => {
    const oldSource = sourceLanguage;

    setSourceLanguage(language);
    setLanguage(oldSource);

    if (translatedText) {
      setText(translatedText);
      setTranslatedText(text);
    }
  };

  return (
    <div className="translator-container">

      {/* Input Header */}
      <div className="input-header">
        <label>Enter your text</label>

        <span>
          {text.length} characters
        </span>
      </div>

      {/* Text Input */}
      <div className="textarea-wrapper">

        <textarea
          value={text}
          onChange={(e) =>
            setText(e.target.value)
          }
          placeholder="Type or speak something..."
          rows="6"
        />

        <button
          className={`voice-button ${
            listening ? "listening" : ""
          }`}
          onClick={startListening}
          title="Voice input"
        >
          {listening ? "🔴" : "🎙️"}
        </button>

      </div>

      {/* Language Selection */}
      <div className="language-row">

        <div className="language-box">

          <label>From</label>

          <select
            value={sourceLanguage}
            onChange={(e) =>
              setSourceLanguage(e.target.value)
            }
          >
            {languages.map((lang) => (
              <option
                value={lang}
                key={lang}
              >
                {lang}
              </option>
            ))}
          </select>

        </div>

        {/* Swap Button */}
        <button
          className="swap-button"
          onClick={swapLanguages}
          title="Swap languages"
        >
          🔄
        </button>

        <div className="language-box">

          <label>To</label>

          <select
            value={language}
            onChange={(e) =>
              setLanguage(e.target.value)
            }
          >
            {languages.map((lang) => (
              <option
                value={lang}
                key={lang}
              >
                {lang}
              </option>
            ))}
          </select>

        </div>

      </div>

      {/* Translate Button */}
      <button
        className="translate-button"
        onClick={handleTranslate}
        disabled={loading}
      >
        {loading
          ? "⏳ Translating..."
          : "✨ Translate"}
      </button>

      {/* Result */}
      <div className="result-header">
        <h3>Translated Text</h3>
      </div>

      <textarea
        value={translatedText}
        readOnly
        placeholder="Your translation will appear here..."
        rows="6"
      />

      {/* Action Buttons */}
      <div className="action-buttons">

        <button
          className="secondary-button"
          onClick={copyTranslation}
          disabled={!translatedText}
        >
          📋 Copy
        </button>

        <button
          className="secondary-button"
          onClick={speakTranslation}
          disabled={!translatedText}
        >
          🔊 Listen
        </button>

        <button
          className="secondary-button"
          onClick={stopSpeaking}
        >
          ⏹️ Stop
        </button>

        <button
          className="clear-button"
          onClick={clearText}
        >
          🗑️ Clear
        </button>

      </div>

    </div>
  );
}

export default Translator;