import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import fs from 'fs'
import path from 'path'
import crypto from 'crypto'
import { spawn } from 'child_process'

const VOICE_MAP = {
  victor: { voice: 'es-ES-AlvaroNeural', rate: '-14%', pitch: '-3Hz' },
  victor_romance: { voice: 'es-ES-AlvaroNeural', rate: '-18%', pitch: '-4Hz' },
  montserrat: { voice: 'es-ES-ElviraNeural', rate: '-15%', pitch: '-1Hz' },
  montserrat_romance: { voice: 'es-ES-ElviraNeural', rate: '-18%', pitch: '-2Hz' },
  jorge: { voice: 'es-MX-JorgeNeural', rate: '-8%', pitch: '+0Hz' },
  dalia: { voice: 'es-MX-DaliaNeural', rate: '-8%', pitch: '+0Hz' },
  alvaro: { voice: 'es-ES-AlvaroNeural', rate: '-8%', pitch: '+0Hz' },
  elvira: { voice: 'es-ES-ElviraNeural', rate: '-8%', pitch: '+0Hz' }
};

function ttsPlugin() {
  return {
    name: 'edge-tts-server',
    apply: 'serve',
    configureServer(server) {
      const cacheDir = path.resolve(process.cwd(), 'public', 'audio', 'cache');
      if (!fs.existsSync(cacheDir)) {
        fs.mkdirSync(cacheDir, { recursive: true });
      }

      server.middlewares.use('/api/tts', async (req, res) => {
        try {
          const parsedUrl = new URL(req.url, 'http://localhost');
          const rawText = parsedUrl.searchParams.get('text');
          const voiceId = parsedUrl.searchParams.get('voiceId') || 'victor';
          const rateOverride = parsedUrl.searchParams.get('rate');

          if (!rawText || !rawText.trim()) {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: 'Missing text parameter' }));
            return;
          }

          const cleanText = rawText
            .replace(/^[—–-]\s*/g, '')
            .replace(/[—–]/g, ', ')
            .replace(/[[\](){}]/g, '')
            .replace(/¿|¡/g, '')
            .trim();

          const voiceConfig = VOICE_MAP[voiceId] || VOICE_MAP.victor;

          // Generate stable decoupled hash for guaranteed instant cache hits
          const hash = crypto.createHash('sha1').update(`${voiceId}|${cleanText}`).digest('hex');
          const cacheFile = path.join(cacheDir, `${voiceId}_${hash}.mp3`);

          if (fs.existsSync(cacheFile) && fs.statSync(cacheFile).size > 500) {
            res.setHeader('Content-Type', 'audio/mpeg');
            res.setHeader('Cache-Control', 'public, max-age=31536000');
            fs.createReadStream(cacheFile).pipe(res);
            return;
          }

          // Write cleanText to temp file to avoid Windows CLI escaping bugs
          const tempTextFile = path.join(cacheDir, `temp_${Date.now()}_${Math.random().toString(36).slice(2)}.txt`);
          fs.writeFileSync(tempTextFile, cleanText, 'utf-8');

          const scriptPath = path.resolve(process.cwd(), 'scripts', 'tts_service.py');
          const pythonProc = spawn('python', [
            scriptPath,
            '--text-file', tempTextFile,
            '--voice', voiceConfig.voice,
            '--rate', rateOverride || voiceConfig.rate,
            '--pitch', voiceConfig.pitch,
            '--out', cacheFile
          ]);

          pythonProc.on('close', (code) => {
            try { if (fs.existsSync(tempTextFile)) fs.unlinkSync(tempTextFile); } catch {}

            if (code === 0 && fs.existsSync(cacheFile) && fs.statSync(cacheFile).size > 500) {
              res.setHeader('Content-Type', 'audio/mpeg');
              res.setHeader('Cache-Control', 'public, max-age=31536000');
              fs.createReadStream(cacheFile).pipe(res);
            } else {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: 'Synthesis failed', code }));
            }
          });

          pythonProc.on('error', (err) => {
            try { if (fs.existsSync(tempTextFile)) fs.unlinkSync(tempTextFile); } catch {}
            res.statusCode = 500;
            res.end(JSON.stringify({ error: 'Process execution error', details: String(err) }));
          });
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Server error', details: String(err) }));
        }
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), ttsPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            return 'vendor';
          }
          if (id.includes('novelChaptersData')) {
            return 'novel-data';
          }
          if (id.includes('dialogueScenariosData')) {
            return 'dialogue-data';
          }
          if (id.includes('conjugationMatrixData')) {
            return 'matrix-data';
          }
        }
      }
    },
    chunkSizeWarningLimit: 1600
  }
})
