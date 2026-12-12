import sys
import argparse
import asyncio
import edge_tts
import os

async def synthesize(text, voice, rate, pitch, out_path):
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    tmp_out = out_path + ".tmp"
    comm = edge_tts.Communicate(text, voice, rate=rate, pitch=pitch)
    await comm.save(tmp_out)
    if os.path.exists(out_path):
        try:
            os.remove(out_path)
        except Exception:
            pass
    os.rename(tmp_out, out_path)

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--text', default=None)
    parser.add_argument('--text-file', default=None)
    parser.add_argument('--voice', required=True)
    parser.add_argument('--rate', default='+0%')
    parser.add_argument('--pitch', default='+0Hz')
    parser.add_argument('--out', required=True)
    args = parser.parse_args()

    text = args.text
    if args.text_file and os.path.exists(args.text_file):
        with open(args.text_file, 'r', encoding='utf-8') as f:
            text = f.read()

    if not text:
        sys.exit(1)

    clean_text = text.strip()
    asyncio.run(synthesize(clean_text, args.voice, args.rate, args.pitch, args.out))

if __name__ == '__main__':
    main()
