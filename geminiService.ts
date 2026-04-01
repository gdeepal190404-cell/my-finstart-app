import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function explainInSimpleWords(topic: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: `Explain "${topic}" in very simple words for a beginner investor. Keep it concise, under 50 words, and use a friendly, encouraging tone.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("AI Explanation Error:", error);
    return "Index funds are like a pre-made basket of different stocks. Instead of buying one company, you buy a small piece of many top companies at once, making it safer and easier.";
  }
}
