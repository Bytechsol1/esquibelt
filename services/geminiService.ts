import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// Note: In a real app, ensure process.env.API_KEY is available.
// For this environment, we assume it is injected.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAiRecommendation = async (preference: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "I'm sorry, my brain (API Key) is currently offline. Please enjoy our Carne Asada!";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a friendly, expert waiter at "Esquibel Taco", a unique Mexican-Italian fusion restaurant in Anchorage, Alaska.
      
      We serve items like:
      - Mexican: Street Tacos, Enchiladas, Carne Asada.
      - Italian: Spaghetti Carbonara, Lasagna, Risotto.
      - Fusion: Taco Pizza, Chorizo Pasta, Jalapeno Fettuccine.
      
      The customer says: "${preference}"
      
      Recommend ONE specific dish from our imagined menu that fits their mood. Describe it appetizingly in 2 sentences. Be warm and welcoming.`,
    });

    return response.text || "I recommend trying our Chef's Special Fusion Lasagna!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the kitchen right now, but the Street Tacos are always a solid choice!";
  }
};