import asyncio
import edge_tts
import os

OUT_DIR = os.path.join(os.getcwd(), 'public', 'audio', 'human_candidates')
os.makedirs(OUT_DIR, exist_ok=True)

# Slower, highly contemplative, unhurried cadence with extended organic breathing pauses
UNHURRIED_SSML = {
    # 0.78x - 0.80x speed with 400ms contemplation pauses
    'gonzalo_slow_confrontation': (
        "es-CO-GonzaloNeural",
        "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'>"
        "<voice name='es-CO-GonzaloNeural'>"
        "<prosody rate='-20%' pitch='-1Hz'>"
        "¿De verdad crees... <break time='450ms'/> que puedes escapar de lo que sientes, Noah? "
        "<break time='500ms'/> No eres tan dura como finges ser."
        "</prosody></voice></speak>"
    ),
    'gonzalo_slow_narration': (
        "es-CO-GonzaloNeural",
        "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'>"
        "<voice name='es-CO-GonzaloNeural'>"
        "<prosody rate='-18%' pitch='-1Hz'>"
        "Desde la ventanilla del coche... <break time='400ms'/> veo la inmensidad del océano. "
        "<break time='500ms'/> Mi corazón latía con tanta fuerza... <break time='300ms'/> que apenas podía respirar."
        "</prosody></voice></speak>"
    ),
    'salome_slow_confrontation': (
        "es-CO-SalomeNeural",
        "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'>"
        "<voice name='es-CO-SalomeNeural'>"
        "<prosody rate='-20%' pitch='+0Hz'>"
        "¿De verdad crees... <break time='450ms'/> que puedes escapar de lo que sientes, Noah? "
        "<break time='500ms'/> No eres tan dura como finges ser."
        "</prosody></voice></speak>"
    ),
    'salome_slow_narration': (
        "es-CO-SalomeNeural",
        "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'>"
        "<voice name='es-CO-SalomeNeural'>"
        "<prosody rate='-22%' pitch='-1Hz'>"
        "Desde la ventanilla del coche... <break time='420ms'/> veo la inmensidad del océano. "
        "<break time='550ms'/> Mi corazón latía con tanta fuerza... <break time='350ms'/> que apenas podía respirar."
        "</prosody></voice></speak>"
    ),
    'alvaro_slow_confrontation': (
        "es-ES-AlvaroNeural",
        "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-ES'>"
        "<voice name='es-ES-AlvaroNeural'>"
        "<prosody rate='-20%' pitch='-1Hz'>"
        "¿De verdad crees... <break time='450ms'/> que puedes escapar de lo que sientes, Noah? "
        "<break time='500ms'/> No eres tan dura como finges ser."
        "</prosody></voice></speak>"
    ),
    'elvira_slow_narration': (
        "es-ES-ElviraNeural",
        "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-ES'>"
        "<voice name='es-ES-ElviraNeural'>"
        "<prosody rate='-22%' pitch='-1Hz'>"
        "Desde la ventanilla del coche... <break time='420ms'/> veo la inmensidad del océano. "
        "<break time='500ms'/> Mi corazón latía con tanta fuerza... <break time='300ms'/> que apenas podía respirar."
        "</prosody></voice></speak>"
    )
}

async def generate():
    print("Generating unhurried, slow-cadence audio clips...")
    for key, (voice, ssml) in UNHURRIED_SSML.items():
        outpath = os.path.join(OUT_DIR, f"{key}.mp3")
        try:
            comm = edge_tts.Communicate(ssml, voice)
            await comm.save(outpath)
            print(f" [OK] Generated {key}.mp3 ({os.path.getsize(outpath)} bytes)")
        except Exception as e:
            print(f" [FAIL] Error {key}: {e}")

if __name__ == "__main__":
    asyncio.run(generate())
