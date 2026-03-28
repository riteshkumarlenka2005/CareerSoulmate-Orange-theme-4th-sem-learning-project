
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getCareerAdvice = async (userInput: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are CareerSoulmate AI. A user asks: "${userInput}". Provide supportive, expert career guidance. Keep it brief and encouraging.`,
      config: {
        systemInstruction: "You are an expert career counselor named Soulmate AI. You focus on empathy, clarity, and actionable roadmaps.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my knowledge base. But remember, you are capable of great things!";
  }
};

export const analyzeArt = async (base64Image: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { text: "Analyze this drawing for a career as a Graphic Designer or Artist. Grade it on creativity, line work, and composition. Give a score out of 100." },
          { inlineData: { mimeType: 'image/png', data: base64Image } }
        ]
      }
    });
    return response.text;
  } catch (error) {
    return "Beautiful attempt! Every stroke is a step toward mastery.";
  }
};

export const generateDNA = async (history: string[]) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Based on these career exploration patterns: [${history.join(', ')}], generate a 'Career DNA' JSON object.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
            intelligences: { type: Type.ARRAY, items: { type: Type.STRING } },
            learningStyle: { type: Type.STRING },
            bestFit: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["strengths", "intelligences", "learningStyle", "bestFit"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    return null;
  }
};
