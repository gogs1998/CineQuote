import { GoogleGenAI, Type } from "@google/genai";
import { ClientDetails, QuoteData } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateQuote = async (details: ClientDetails): Promise<QuoteData> => {
  const modelId = "gemini-2.5-flash";

  const systemInstruction = `
    You are an elite, high-end videography producer and creative director. 
    Your goal is to create persuasive, beautifully written, and professional proposals for prospective clients.
    Tone: Sophisticated, cinematic, reassuring, and professional.
    Currency: USD.
    
    You will receive client details. You must generate a structured JSON response containing:
    1. A catchy, cinematic Title for the package.
    2. A short Summary (1-2 sentences).
    3. A "Creative Vision" paragraph describing the mood, style, and emotional impact of the video (approx 80-100 words).
    4. A list of specific Deliverables (e.g., "3-5 Minute Highlight Film", "Teaser for Social Media").
    5. A list of Line Items with prices (e.g., Pre-production, Full Day Shooting, Drone Operator, Editing, Color Grading).
    6. A calculated Total Price based on the line items.
    7. A generic Timeline description (e.g., "4-6 weeks post-production").
    8. Mood Keywords (3-4 words) that describe the visual style (e.g., "warm, nostalgic, cinematic" or "high-energy, neon, fast"). These will be used to search for a stock photo.
  `;

  const userPrompt = `
    Client Name: ${details.clientName}
    Project Name: ${details.projectName}
    Project Type: ${details.projectType}
    Date: ${details.projectDate}
    Location: ${details.location}
    Budget/Notes: ${details.budgetRange}. ${details.notes}
    
    Generate a detailed quote based on these details. If budget is low, adjust deliverables accordingly. If high, add premium services.
  `;

  const response = await ai.models.generateContent({
    model: modelId,
    contents: userPrompt,
    config: {
      systemInstruction: systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          creativeVision: { type: Type.STRING },
          moodKeywords: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          deliverables: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          lineItems: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                description: { type: Type.STRING },
                details: { type: Type.STRING },
                price: { type: Type.NUMBER }
              },
              required: ["description", "price"]
            }
          },
          totalPrice: { type: Type.NUMBER },
          timeline: { type: Type.STRING }
        },
        required: ["title", "creativeVision", "deliverables", "lineItems", "totalPrice", "timeline", "moodKeywords", "summary"]
      }
    }
  });

  const text = response.text;
  if (!text) {
    throw new Error("No response generated from AI");
  }

  return JSON.parse(text) as QuoteData;
};
