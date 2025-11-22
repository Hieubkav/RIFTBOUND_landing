
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateLore = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    return "Sương mù của Khe Nứt quá dày đặc... (Thiếu API Key)";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Bạn là người dẫn truyện của game bài 'Riftbound', một thế giới giả tưởng đen tối. 
      Hãy viết một đoạn cốt truyện ngắn, bí ẩn và mang màu sắc hắc ám (tối đa 50 từ) bằng Tiếng Việt về chủ đề: ${prompt}.
      Giọng văn: U tối, Huyền bí, Sử thi.`,
    });
    
    return response.text || "Các cuộn giấy cổ xưa vẫn im lặng.";
  } catch (error) {
    console.error("Lore generation failed:", error);
    return "Khe Nứt làm gián đoạn kết nối. Hãy thử lại sau.";
  }
};
