import { GoogleGenAI, Type, Modality } from "@google/genai";
import { DesignState, NailParameters, Language } from '../types';
import { NAIL_OPTIONS, UI_TEXT } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

function getRandomOption<T>(options: T[]): T {
  return options[Math.floor(Math.random() * options.length)];
}

const getBestMatchParameters = async (faceImage: DesignState['faceImage'], handImage: DesignState['handImage']): Promise<NailParameters> => {
  if (!faceImage || !handImage) {
    throw new Error("Face and hand images are required for best match.");
  }

  const prompt = `You are an expert fashion and beauty advisor. Analyze the provided image of a person's face and hands. Based on their skin tone, the lighting, the hand shape, and the overall aesthetic, recommend the most elegant and suitable nail design.

Choose from the following options ONLY:
- Shape: ${NAIL_OPTIONS.shape.join(', ')}
- Length: ${NAIL_OPTIONS.length.join(', ')}
- Base Color: ${NAIL_OPTIONS.baseColor.join(', ')}
- Design/Pattern: ${NAIL_OPTIONS.design.join(', ')}
- Finish/Texture: ${NAIL_OPTIONS.finish.join(', ')}

Return your response as a single, minified JSON object with no extra text or explanations. The JSON object should have the following keys: "shape", "length", "baseColor", "design", "finish".
`;

  const faceImagePart = { inlineData: { mimeType: faceImage.mimeType, data: faceImage.base64 } };
  const handImagePart = { inlineData: { mimeType: handImage.mimeType, data: handImage.base64 } };
  const textPart = { text: prompt };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts: [textPart, faceImagePart, handImagePart] },
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          shape: { type: Type.STRING, enum: NAIL_OPTIONS.shape },
          length: { type: Type.STRING, enum: NAIL_OPTIONS.length },
          baseColor: { type: Type.STRING, enum: NAIL_OPTIONS.baseColor },
          design: { type: Type.STRING, enum: NAIL_OPTIONS.design },
          finish: { type: Type.STRING, enum: NAIL_OPTIONS.finish },
        },
        required: ["shape", "length", "baseColor", "design", "finish"]
      },
    },
  });

  try {
    const jsonString = response.text.trim();
    return JSON.parse(jsonString) as NailParameters;
  } catch (e) {
    throw new Error("Failed to parse AI response for best match.");
  }
};

const getFinalPrompt = (params: NailParameters, context: string, quality: string, lang: Language): string => {
    if (lang === 'VN') {
         return `Tạo ảnh photorealistic chất lượng cao, độ phân giải ${quality}. (TUYỆT ĐỐI KHÔNG CHỈNH SỬA KHUÔN MẶT, CHỈ DÙNG BỐI CẢNH/ÁNH SÁNG TỪ ẢNH KHUÔN MẶT). Áp dụng thiết kế móng sau lên khu vực bàn tay: Hình dáng: ${params.shape}, Độ dài: ${params.length}, Màu sắc cơ bản: ${params.baseColor}, Họa tiết: ${params.design}, Hoàn thiện: ${params.finish}. Bối cảnh/Tạo hình: ${context}.`;
    }
    return `Create a high-quality photorealistic image, ${quality} resolution. (ABSOLUTELY DO NOT EDIT THE FACE. ONLY USE THE CONTEXT/LIGHTING FROM THE FACE IMAGE). Apply the following nail design to the hand area: Shape: ${params.shape}, Length: ${params.length}, Base Color: ${params.baseColor}, Design: ${params.design}, Finish: ${params.finish}. Context/Posing: ${context}.`;
};


export const generateNailDesignImage = async (state: DesignState, lang: Language): Promise<string[]> => {
  let designParams: NailParameters;
  const texts = UI_TEXT[lang];

  if (state.metaOption === 'Random') {
    designParams = {
      shape: getRandomOption(NAIL_OPTIONS.shape),
      length: getRandomOption(NAIL_OPTIONS.length),
      baseColor: getRandomOption(NAIL_OPTIONS.baseColor),
      design: getRandomOption(NAIL_OPTIONS.design),
      finish: getRandomOption(NAIL_OPTIONS.finish),
    };
  } else if (state.metaOption === 'Best Match') {
    try {
        designParams = await getBestMatchParameters(state.faceImage, state.handImage);
    } catch (e) {
        console.error("Best match failed:", e);
        throw new Error(texts.errors.best_match_failed);
    }
  } else {
    designParams = {
      shape: state.shape,
      length: state.length,
      baseColor: state.baseColor,
      design: state.design,
      finish: state.finish,
    };
  }
  
  if (!state.faceImage || !state.handImage) {
      throw new Error(texts.errors.missing_images);
  }

  const finalPrompt = getFinalPrompt(designParams, state.contextPrompt, state.quality, lang);

  const faceImagePart = { inlineData: { mimeType: state.faceImage.mimeType, data: state.faceImage.base64 } };
  const handImagePart = { inlineData: { mimeType: state.handImage.mimeType, data: state.handImage.base64 } };
  const textPart = { text: finalPrompt };

  const generateSingleImage = async (): Promise<string> => {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
        parts: [ textPart, faceImagePart, handImagePart ],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
        return part.inlineData.data;
        }
    }
    
    throw new Error("No image data returned from API.");
  }

  const imagePromises: Promise<string>[] = [];
  for (let i = 0; i < state.imageCount; i++) {
    imagePromises.push(generateSingleImage());
  }

  return Promise.all(imagePromises);
};