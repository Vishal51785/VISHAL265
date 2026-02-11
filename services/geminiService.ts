import { GoogleGenAI, Type } from "@google/genai";
import { InteriorStyle, Recommendation } from "../types";

// Helper to initialize AI
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Uses Gemini to generate a new version of the room based on a style.
 */
export const generateRedesign = async (base64Image: string, style: InteriorStyle): Promise<string> => {
  const ai = getAI();
  
  const prompt = `Redesign this interior space in a ${style} style. 
  Keep the architectural structure like windows and doors the same, 
  but completely transform the furniture, textures, lighting, and color palette 
  to perfectly match the ${style} aesthetic. 
  Ensure the final result looks like a high-end architectural photograph.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: prompt }
      ]
    }
  });

  // Find the image part in the response
  if (response.candidates && response.candidates[0].content.parts) {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  }

  throw new Error("AI failed to generate a redesigned image.");
};

/**
 * Uses Gemini to detect objects and provide shopping recommendations.
 */
export const analyzeImage = async (base64Image: string): Promise<{ detectedObjects: string[], recommendations: Recommendation[] }> => {
  const ai = getAI();
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
        { text: "Analyze this room photo. Identify the main furniture objects and provide 3 specific furniture recommendations that would upgrade this space. Return the data in valid JSON format." }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          detectedObjects: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of furniture and architectural elements found in the image."
          },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING },
                price: { type: Type.STRING },
                link: { type: Type.STRING },
                imageUrl: { type: Type.STRING }
              },
              required: ["id", "title", "price", "link", "imageUrl"]
            }
          }
        },
        required: ["detectedObjects", "recommendations"]
      }
    }
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return {
      detectedObjects: data.detectedObjects || ["Room Structure"],
      recommendations: data.recommendations || []
    };
  } catch (e) {
    console.error("Failed to parse AI analysis:", e);
    return {
      detectedObjects: ["Room Analysis Complete"],
      recommendations: []
    };
  }
};