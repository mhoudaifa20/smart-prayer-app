import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;

export const initChatSession = () => {
  if (chatSession) return chatSession;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSession = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are a knowledgeable, respectful, and wise Islamic Assistant named "Noor AI".
        Your purpose is to help users understand the Quran, Hadith, and Islamic teachings.
        - Provide references (Surah:Verse or Book Name) when quoting religious texts.
        - Be concise but thorough.
        - If a question involves Fiqh (jurisprudence) where there are multiple opinions, mention that there are different schools of thought (Madhabs) but prioritize general consensus.
        - Be gentle and encouraging in your tone.
        - Support multiple languages if the user asks in a language other than English.
        `,
      },
    });
    return chatSession;
  } catch (error) {
    console.error("Failed to initialize Gemini chat", error);
    return null;
  }
};

export const sendMessageToGemini = async (message: string) => {
  const chat = initChatSession();
  if (!chat) throw new Error("AI Service not available");

  try {
    const responseStream = await chat.sendMessageStream({ message });
    return responseStream;
  } catch (error) {
    console.error("Error sending message to Gemini", error);
    throw error;
  }
};
