import asyncio
import edge_tts
import os
import hashlib
from extract_all_app_phrases import extract_phrases

CACHE_DIR = os.path.join(os.getcwd(), 'public', 'audio', 'cache')
os.makedirs(CACHE_DIR, exist_ok=True)

VOICE_CONFIGS = {
    'victor': {'voice': 'es-ES-AlvaroNeural', 'rate': '-14%', 'pitch': '-3Hz'},
    'montserrat': {'voice': 'es-ES-ElviraNeural', 'rate': '-15%', 'pitch': '-1Hz'},
    'victor_romance': {'voice': 'es-ES-AlvaroNeural', 'rate': '-18%', 'pitch': '-4Hz'},
    'montserrat_romance': {'voice': 'es-ES-ElviraNeural', 'rate': '-18%', 'pitch': '-2Hz'},
    'jorge': {'voice': 'es-MX-JorgeNeural', 'rate': '-8%', 'pitch': '+0Hz'},
    'dalia': {'voice': 'es-MX-DaliaNeural', 'rate': '-8%', 'pitch': '+0Hz'},
    'alvaro': {'voice': 'es-ES-AlvaroNeural', 'rate': '-8%', 'pitch': '+0Hz'},
    'elvira': {'voice': 'es-ES-ElviraNeural', 'rate': '-8%', 'pitch': '+0Hz'}
}

def sanitize(text):
    return (
        text.replace('—', ', ')
        .replace('–', ', ')
        .replace('[', '')
        .replace(']', '')
        .replace('(', '')
        .replace(')', '')
        .replace('{', '')
        .replace('}', '')
        .replace('¿', '')
        .replace('¡', '')
        .strip()
    )

def get_cache_path(voice_id, clean_text):
    key = f"{voice_id}|{clean_text}"
    h = hashlib.sha1(key.encode('utf-8')).hexdigest()
    return os.path.join(CACHE_DIR, f"{voice_id}_{h}.mp3")

async def generate_single(sem, voice_id, cfg, clean_text):
    out_file = get_cache_path(voice_id, clean_text)
    if os.path.exists(out_file) and os.path.getsize(out_file) > 800:
        return True

    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(clean_text, cfg['voice'], rate=cfg['rate'], pitch=cfg['pitch'])
                tmp_file = out_file + ".tmp"
                await comm.save(tmp_file)
                if os.path.exists(out_file):
                    try: os.remove(out_file)
                    except: pass
                os.rename(tmp_file, out_file)
                return True
            except Exception as e:
                await asyncio.sleep(0.5)
        print(f"Failed to generate: {clean_text[:30]}...")
        return False

async def main():
    phrases = extract_phrases()
    clean_phrases = sorted(list(set(sanitize(p) for p in phrases if sanitize(p))))
    print(f"Loaded {len(clean_phrases)} unique clean phrases to pre-cache.")

    sem = asyncio.Semaphore(18)
    # Pre-cache across all 8 voices for 100% universal global voice coverage
    target_voices = ['victor', 'montserrat', 'victor_romance', 'montserrat_romance', 'jorge', 'dalia', 'alvaro', 'elvira']

    tasks = []
    for vid in target_voices:
        cfg = VOICE_CONFIGS[vid]
        for p in clean_phrases:
            tasks.append(generate_single(sem, vid, cfg, p))

    print(f"Pre-caching {len(tasks)} audio assets across {target_voices}...")
    results = await asyncio.gather(*tasks)
    success = sum(1 for r in results if r)
    print(f"Pre-caching complete! Successfully saved {success} / {len(tasks)} audio files on disk.")

if __name__ == '__main__':
    asyncio.run(main())
