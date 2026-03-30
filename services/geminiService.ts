
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateSlideContent = async (topic: string) => {
  const prompt = `Generate a professional infographic content in Arabic about the topic: "${topic}". 
  The response must be in JSON format suitable for a carousel slide.
  Include:
  - A main title (short and catchy).
  - A highlight text (a statistic or key takeaway).
  - 6 informational points, each with a short sentence (max 12 words) and a suggested icon category from [TRADE, PARTNERSHIP, GROWTH, AGRICULTURE, INVESTMENT, STRATEGY, ENERGY, TECH, HEALTH, EDUCATION, TRANSPORT, ENVIRONMENT].
  - A speaker name and title related to the topic.
  - An event name and a date.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mainTitle: { type: Type.STRING },
            highlightText: { type: Type.STRING },
            points: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING },
                  icon: { type: Type.STRING }
                },
                required: ["text", "icon"]
              }
            },
            speakerName: { type: Type.STRING },
            speakerTitle: { type: Type.STRING },
            eventTitle: { type: Type.STRING },
            eventDate: { type: Type.STRING }
          },
          required: ["mainTitle", "highlightText", "points", "speakerName", "speakerTitle", "eventTitle", "eventDate"]
        }
      }
    });

    if (!response || !response.text) {
      console.error("Gemini returned an empty response.");
      return null;
    }

    const text = response.text.trim();
    const result = JSON.parse(text || '{}');
    return result;
  } catch (error) {
    console.error("Error generating content:", error);
    return null;
  }
};