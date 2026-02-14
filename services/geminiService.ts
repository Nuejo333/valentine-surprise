import { GoogleGenAI, Type } from "@google/genai";
import { GeminiResponse } from "../types";

const getAIClient = async (requireUserKey = false) => {
  let apiKey = process.env.API_KEY || '';
  
  if (requireUserKey && (window as any).aistudio) {
    const hasKey = await (window as any).aistudio.hasSelectedApiKey();
    if (!hasKey) {
      await (window as any).aistudio.openSelectKey();
    }
    // Re-instantiate to ensure we pick up the injected key if the environment allows
    // In many setups, the key is injected into process.env.API_KEY after selection
    apiKey = process.env.API_KEY || '';
  }
  
  return new GoogleGenAI({ apiKey });
};

export const generateLoveNote = async (): Promise<GeminiResponse> => {
  const ai = await getAIClient();
  if (!process.env.API_KEY) {
    return {
      poem: "Roses are red, violets are blue, even without AI, my love is true! 💖",
      dateIdea: "A virtual dinner date looking at the same moon."
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a short, cute, and romantic poem (max 4 lines) about long-distance love between someone in Italy and someone in Peru. 
      Then, suggest a cute "Virtual Date" idea for them. 
      Return JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            poem: { type: Type.STRING },
            dateIdea: { type: Type.STRING }
          },
          required: ["poem", "dateIdea"]
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text) as GeminiResponse;
    }
    throw new Error("No response text");
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      poem: "Miles may separate us,\nBut my heart is right there with you.\nFrom Italy to Peru,\nMy Valentine is you. 🌎❤️",
      dateIdea: "Let's watch a movie together on a video call with popcorn!"
    };
  }
};

export const generateCustomImage = async (prompt: string, size: '1K' | '2K' | '4K'): Promise<string | null> => {
  // Uses gemini-3-pro-image-preview which requires user API key
  const ai = await getAIClient(true);
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [{ text: prompt }],
      },
      config: {
        imageConfig: {
          aspectRatio: "1:1",
          imageSize: size
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Gen Error:", error);
    throw error;
  }
};

export const generateVeoVideo = async (
  prompt: string, 
  imageBase64: string, 
  aspectRatio: '16:9' | '9:16'
): Promise<string | null> => {
  // Veo requires user selected key
  const ai = await getAIClient(true);
  
  try {
    // Strip header if present to get raw base64
    const base64Data = imageBase64.split(',')[1] || imageBase64;

    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt: prompt,
      image: {
        imageBytes: base64Data,
        mimeType: 'image/png', // Assuming PNG or JPEG converted to proper base64
      },
      config: {
        numberOfVideos: 1,
        resolution: '720p', // Fast preview supports 720p
        aspectRatio: aspectRatio
      }
    });

    // Poll for completion
    while (!operation.done) {
      await new Promise(resolve => setTimeout(resolve, 5000)); // Poll every 5s
      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) return null;

    // Fetch the actual video bytes
    const videoResponse = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
    const blob = await videoResponse.blob();
    return URL.createObjectURL(blob);

  } catch (error) {
    console.error("Veo Error:", error);
    if (error instanceof Error && error.message.includes("Requested entity was not found")) {
      // Handle race condition or key issues
       if ((window as any).aistudio) await (window as any).aistudio.openSelectKey();
       throw new Error("Please select your API key again.");
    }
    throw error;
  }
};