import { GoogleGenAI, Type } from "@google/genai";
import type { Trademark } from '../types';

// Fix: The API key should be passed directly as per the guidelines, without type casting.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      term: {
        type: Type.STRING,
        description: "The exact trademarked term found in the phrase.",
      },
      wordCount: {
        type: Type.INTEGER,
        description: "The number of words in the trademarked term (e.g., 1 for a single word, 2 for two words).",
      },
    },
    required: ["term", "wordCount"],
  },
};

export const checkTrademarks = async (phrase: string, products: string[]): Promise<Trademark[]> => {
  const systemInstruction = `You are an expert AI assistant specializing in United States Patent and Trademark Office (USPTO) trademark searches for print-on-demand products. Your task is to analyze a given phrase and identify any potential trademark infringements for a specific list of product categories. You must only return trademarks that are found within the provided phrase.`;

  const prompt = `
    Please analyze the following phrase for trademarks: "${phrase}"

    Check for trademarks specifically within these product categories:
    - ${products.join('\n- ')}

    Identify both single-word trademarks and multi-word (consecutive) trademarks present in the phrase.

    Return a JSON array of all found trademarks. For each trademark, provide the exact term and the number of words it contains. If no trademarks are found, you must return an empty array ([]).
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.1,
      },
    });
    
    const textResponse = response.text.trim();
    if (!textResponse) {
        console.warn("Gemini API returned an empty response.");
        return [];
    }

    const parsedJson = JSON.parse(textResponse);
    
    // Basic validation
    if (Array.isArray(parsedJson)) {
        return parsedJson.filter(item => 
            typeof item === 'object' &&
            item !== null &&
            'term' in item &&
            'wordCount' in item &&
            typeof item.term === 'string' &&
            typeof item.wordCount === 'number'
        );
    }
    
    console.error("Parsed response is not an array:", parsedJson);
    return [];

  } catch (error) {
    console.error("Error calling Gemini API or parsing response:", error);
    throw new Error("Failed to communicate with the trademark analysis service.");
  }
};