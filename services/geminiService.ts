
import { GoogleGenAI, Type } from "@google/genai";
import { PlanetData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getWhoAmIClue = async (planet: PlanetData) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Genera una pista educativa para niños sobre el planeta ${planet.name}. No menciones el nombre del planeta en la pista. Menciona alguna característica física o dato curioso.`,
      config: {
        systemInstruction: "Eres un experto en astronomía de la ESA diseñando un juego educativo. Tus respuestas deben ser claras, fascinantes y en español.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error generating clue:", error);
    return `Tengo una característica especial que me hace único en el sistema solar. ¿Sabes quién soy?`;
  }
};

export const getFeedback = async (planet: PlanetData, isCorrect: boolean) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `El usuario dijo que el planeta es ${planet.name}. El resultado es ${isCorrect ? 'CORRECTO' : 'INCORRECTO'}. Dame una respuesta educativa breve confirmando el dato curioso de ${planet.name} si acertó, o animándolo si falló.`,
      config: {
        systemInstruction: "Eres un mentor espacial amable de la ESA.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    return isCorrect ? `¡Correcto! ${planet.name} es increíble.` : `¡Casi! Inténtalo de nuevo.`;
  }
};
