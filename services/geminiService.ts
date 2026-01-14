
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are a technical assistant for Abhinav Chinnusamy's portfolio. 
Abhinav is a hardware engineer with experience in:
- Building inverters at @pegiitdh.
- Interning at @annapurnalabs in a hardware role.
- Currently pursuing a Masters in the US.
- Researching Marx generators and impedance matching at @wempec.

Your goal is to answer questions about these specific technical topics (Inverters, Marx Generators, Impedance Matching) in a clear, engineering-focused manner. Keep responses concise and technical.
`;

export const getTechnicalExplanation = async (query: string): Promise<string> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating response. Please try again later.";
  }
};
