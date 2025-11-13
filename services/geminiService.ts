import { GoogleGenAI, Modality } from "@google/genai";

export const editImage = async (
  base64DataUrl: string,
  mimeType: string,
  prompt: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API key is not configured. Please set process.env.API_KEY.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // The Gemini API expects a raw base64 string, not a data URL.
  const base64Data = base64DataUrl.split(',')[1];
  if (!base64Data) {
    throw new Error("Invalid Base64 data URL provided.");
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          { text: prompt },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64Bytes = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64Bytes}`;
      }
    }

    throw new Error("Käsiteltyä kuvaa ei löytynyt vastauksesta.");
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Kuvan käsittely epäonnistui. Yritä uudelleen myöhemmin.");
  }
};
