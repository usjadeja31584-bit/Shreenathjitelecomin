import 'dotenv/config';
import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const app = express();
app.use(express.json());

const PROMO_SCRIPT_GU =
  'હેલો ગોંડલ! નવો સ્માર્ટફોન લેવો છે? તો આજે જ પધારો મહાદેવ બારી, વિક્રમસિંહજી કોમ્પ્લેક્સના સૌથી વિશ્વસનીય શોરૂમ — શ્રીનાથજી ટેલિકોમ! અહીં મળશે લેટેસ્ટ iPhone 16, Samsung Galaxy, vivo V-Series અને OnePlus નો લાઈવ ડેમો! માત્ર દસ મિનિટમાં ઝીરો ડાઉનપેમેન્ટ EMI, જૂના ફોન પર બેસ્ટ એક્સચેન્જ ઓફર, ઓરિજિનલ એસેસરીઝ અને સેમ-ડે ફાસ્ટ મોબાઈલ રિપેરિંગ! તો રાહ શેની જુઓ છો? નવા સ્માર્ટફોન અને લાઈવ ડેમો માટે પધારો ગોંડલના પોતાના શોરૂમ — શ્રીનાથજી ટેલિકોમ!';

let cachedPromoAudio: {audioBase64: string; mimeType: string} | null = null;
let inFlightGeneration: Promise<{audioBase64: string; mimeType: string}> | null = null;

function getGeminiClient(apiVersion: string): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in environment secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generatePromoVoiceover(): Promise<{audioBase64: string; mimeType: string}> {
  if (cachedPromoAudio) {
    return cachedPromoAudio;
  }
  if (inFlightGeneration) {
    return inFlightGeneration;
  }

  inFlightGeneration = (async () => {
    const attempts: Array<{
      apiVersion: string;
      model: string;
      useMetadata: boolean;
    }> = [
      {apiVersion: 'v1alpha', model: 'gemini-3.8-flash-tts', useMetadata: true},
      {apiVersion: 'v1beta', model: 'gemini-3.8-flash-tts', useMetadata: false},
      {apiVersion: 'v1beta', model: 'gemini-3.8-flash-lite-tts', useMetadata: false},
    ];

    let lastError: Error | null = null;
    for (const attempt of attempts) {
      try {
        const ai = getGeminiClient(attempt.apiVersion);
        const part = attempt.useMetadata
          ? {
              text: PROMO_SCRIPT_GU,
              speechMetadata: {
                style:
                  'Excited, high-energy, charismatic retail commercial announcer speaking upbeat persuasive Gujarati with punchy marketing emphasis and fast lively pacing',
              },
            }
          : {
              text: `Speak like an excited, high-energy, enthusiastic Gujarati commercial radio & showroom marketing announcer with fast lively pacing: ${PROMO_SCRIPT_GU}`,
            };

        const response = await ai.models.generateContent({
          model: attempt.model,
          contents: [{role: 'user', parts: [part]}],
          config: {
            responseModalities: ['AUDIO'],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {voiceName: 'Puck'},
              },
            },
          },
        });

        const inlinePart = response.candidates?.[0]?.content?.parts?.find(
          (p) => p.inlineData?.data
        )?.inlineData;

        if (!inlinePart?.data) {
          throw new Error('Voice generation returned empty audio data.');
        }

        const result = {
          audioBase64: inlinePart.data,
          mimeType: inlinePart.mimeType || 'audio/wav',
        };
        cachedPromoAudio = result;
        return result;
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));
        console.warn(
          `TTS attempt failed (${attempt.apiVersion} / ${attempt.model}):`,
          lastError.message
        );
      }
    }

    throw lastError ?? new Error('Failed to generate promo voiceover.');
  })();

  try {
    return await inFlightGeneration;
  } finally {
    inFlightGeneration = null;
  }
}

app.post('/api/promo-voice', async (_req, res) => {
  try {
    const audio = await generatePromoVoiceover();
    res.json(audio);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to generate promo voiceover.';
    console.error('Promo TTS error:', error);
    res.status(500).json({error: message});
  }
});

async function startServer() {
  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Shreenathji Telecom server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
