
import { GoogleGenAI, Modality } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a new image based on a user's photo and a text prompt for a style change.
 * @param base64Image The base64 encoded string of the user's photo.
 * @param mimeType The MIME type of the user's photo.
 * @param prompt The user's text description of the desired style change.
 * @returns A promise that resolves to a data URL (base64) of the generated image.
 */
export async function generateStyledImage(
  base64Image: string,
  mimeType: string,
  prompt: string
): Promise<string> {
  try {
    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType,
      },
    };

    const textPart = {
      text: `Analyze the person in the provided image. Generate a new, photorealistic image of the same person but with the following style change: "${prompt}". Maintain the original person's facial features, expression, and ethnicity. The background, lighting, and any unmodified clothing should be kept as similar as possible to the original image to ensure a realistic virtual try-on experience.`,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [imagePart, textPart] },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64ImageBytes: string = part.inlineData.data;
        return `data:${part.inlineData.mimeType};base64,${base64ImageBytes}`;
      }
    }

    throw new Error("The API did not return an image. Please try again.");
  } catch (error) {
    console.error("Error generating styled image:", error);
    throw new Error("Failed to generate image. Please check your prompt and try again.");
  }
}
