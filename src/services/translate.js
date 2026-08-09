import axios from "axios";

export async function translateText(text, targetLanguage) {
  try {
    // API integration will be added here
    return `Translated to ${targetLanguage}: ${text}`;
  } catch (error) {
    return "Translation failed.";
  }
}