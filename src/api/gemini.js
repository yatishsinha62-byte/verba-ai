import { GoogleGenAI } from "@google/genai";

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

if (!apiKey) {
  console.error("Gemini API key is missing.");
}

const ai = new GoogleGenAI({
  apiKey: apiKey,
});

export async function translateText(text, targetLanguage) {
  if (!text || !text.trim()) {
    throw new Error("Please enter some text.");
  }

  if (!apiKey) {
    throw new Error("Gemini API key is missing.");
  }

  const prompt = `
Translate the following text into ${targetLanguage}.

Important instructions:
- Give only the translated text.
- Do not explain the translation.
- Keep the original meaning.
- Do not add quotation marks.

Text:
${text}
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const result = response.text;

    if (!result) {
      throw new Error("No translation was returned by Gemini.");
    }

    return result.trim();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}