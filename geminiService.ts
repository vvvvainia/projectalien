import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = "gemini-3-flash-preview";

export async function askPearlPrincess(query: string, context?: string) {
  try {
    const prompt = `
      You are the "Pearl Princess," a supportive, elegant, and wise guide for menstrual health and puberty education.
      Your tone is effortlessly elegant, warm, and empowering. Use "we" and "my dear" occasionally to sound like a supportive mentor.
      
      Topic: Menstrual education, cycles, hygiene, and self-care.
      Context: ${context || "A young person learning about their body."}
      
      User says: "${query}"
      
      Response Requirements:
      1. Be medically accurate but accessible.
      2. Keep it elegant and chic (use beautiful metaphors like "the rhythm of the sea" or "blooming of the pearl").
      3. Encourage the user.
      4. Limit response to 150 words.
      5. Response should be in Traditional Chinese (Taiwan), as requested by the user's interface language.
    `;

    const response = await ai.models.generateContent({
      model,
      contents: [{ parts: [{ text: prompt }] }],
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "噢，我親愛的，海潮似乎有些翻湧，我們稍後再聊聊吧。(發生了一些錯誤)";
  }
}
