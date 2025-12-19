
import { GoogleGenAI } from "@google/genai";
import { ClothingItem, ViewType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateInitialMannequin(prompt: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }]
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Erro ao gerar manequim inicial:", error);
    return null;
  }
}

export async function applyClothingToMannequin(
  baseImageUrl: string,
  top: ClothingItem | null,
  bottom: ClothingItem | null,
  colorOverride: string | null,
  view: ViewType = 'front'
): Promise<string | null> {
  try {
    const base64Data = baseImageUrl.split(',')[1];
    
    let instruction = `Vista esta manequim de porcelana. Visualize a manequim de ${view === 'front' ? 'frente (frontal)' : 'costas (traseira focando no bumbum)'}. `;
    
    const color = colorOverride || (top?.color || bottom?.color || "preto");

    if (top || bottom) {
      instruction += `A manequim está usando: `;
      if (top) instruction += `um(a) ${top.name} de cor ${color} feito de ${top.material}. `;
      if (bottom) {
        // Se for fio dental, especificar para a IA em termos que ela entenda bem (Thong/G-string)
        const isFioDental = bottom.name.toLowerCase().includes('fio dental');
        const bottomDesc = isFioDental ? `uma calcinha estilo fio dental (thong/G-string) muito cavada` : `um(a) ${bottom.name}`;
        instruction += `${bottomDesc} de cor ${color} feita de ${bottom.material}. `;
      }
      
      if (view === 'back') {
        instruction += " FOCO ESPECIAL NA VISTA TRASEIRA: Mostre o caimento da calcinha no bumbum da manequim de porcelana de forma elegante e artística.";
      }
    } else {
      instruction = "Mantenha a manequim de porcelana original sem roupas. Use tarjas pretas de censura estilizadas se necessário para manter 0 impacto visual.";
    }

    instruction += " O corpo deve ser de PORCELANA CINZA FOSCA, sem traços humanos realistas, sem cabelo, sem rosto. Estilo escultura moderna. 0 impacto, foco no design têxtil.";

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: 'image/png'
            }
          },
          { text: instruction }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "3:4"
        }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Erro ao aplicar roupa:", error);
    return null;
  }
}
