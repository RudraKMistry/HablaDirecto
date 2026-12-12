import asyncio
import edge_tts
import os

OUT_DIR = os.path.join(os.getcwd(), 'public', 'audio', 'voice_comparison')
os.makedirs(OUT_DIR, exist_ok=True)

SAMPLES = [
  ("castilian_elvira_normal", "Desde la ventanilla del coche veo la inmensidad del océano.", "es-ES-ElviraNeural", "+0%"),
  ("castilian_elvira_slow", "Desde la ventanilla del coche veo la inmensidad del océano.", "es-ES-ElviraNeural", "-15%"),
  ("latam_dalia_normal", "Desde la ventanilla del coche veo la inmensidad del océano.", "es-MX-DaliaNeural", "+0%"),
  ("latam_dalia_slow", "Desde la ventanilla del coche veo la inmensidad del océano.", "es-MX-DaliaNeural", "-15%"),
  ("castilian_alvaro_normal", "¿De verdad crees que puedes escapar de lo que sientes, Noah?", "es-ES-AlvaroNeural", "+0%"),
  ("castilian_alvaro_slow", "¿De verdad crees que puedes escapar de lo que sientes, Noah?", "es-ES-AlvaroNeural", "-15%"),
  ("latam_jorge_normal", "¿De verdad crees que puedes escapar de lo que sientes, Noah?", "es-MX-JorgeNeural", "+0%"),
  ("latam_jorge_slow", "¿De verdad crees que puedes escapar de lo que sientes, Noah?", "es-MX-JorgeNeural", "-15%"),
]

async def main():
  for name, text, voice, rate in SAMPLES:
    outpath = os.path.join(OUT_DIR, f"{name}.mp3")
    comm = edge_tts.Communicate(text, voice, rate=rate)
    await comm.save(outpath)
    print(f"Generated: {name}.mp3 ({voice}, rate={rate})")

if __name__ == "__main__":
  asyncio.run(main())
