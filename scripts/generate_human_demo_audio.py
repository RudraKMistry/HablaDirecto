import asyncio
import edge_tts
import os

OUT_DIR = os.path.join(os.getcwd(), 'public', 'audio', 'human_candidates')
os.makedirs(OUT_DIR, exist_ok=True)

LINES = {
    'confrontation': "¿De verdad crees que puedes escapar de lo que sientes, Noah? No eres tan dura como finges ser.",
    'narration': "Desde la ventanilla del coche veo la inmensidad del océano. Mi corazón latía con tanta fuerza que apenas podía respirar.",
    'banter': "No te rayes tanto, vámonos antes de que esto se ponga más complicado. Sabes perfectamente que tengo razón."
}

# SSML formatted lines with organic micro-pauses and human cadence
SSML_LINES = {
    'gonzalo_confrontation': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'><voice name='es-CO-GonzaloNeural'><prosody rate='-3%' pitch='+0Hz'>¿De verdad crees... <break time='240ms'/> que puedes escapar de lo que sientes, Noah? <break time='320ms'/> No eres tan dura como finges ser.</prosody></voice></speak>",
    'gonzalo_narration': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'><voice name='es-CO-GonzaloNeural'><prosody rate='-2%' pitch='-1Hz'>Desde la ventanilla del coche... <break time='200ms'/> veo la inmensidad del océano. <break time='300ms'/> Mi corazón latía con tanta fuerza que apenas podía respirar.</prosody></voice></speak>",
    'gonzalo_banter': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'><voice name='es-CO-GonzaloNeural'><prosody rate='+2%' pitch='+0Hz'>No te rayes tanto, <break time='160ms'/> vámonos antes de que esto se ponga más complicado. <break time='250ms'/> Sabes perfectamente que tengo razón.</prosody></voice></speak>",

    'salome_confrontation': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'><voice name='es-CO-SalomeNeural'><prosody rate='-2%' pitch='+0Hz'>¿De verdad crees... <break time='220ms'/> que puedes escapar de lo que sientes, Noah? <break time='300ms'/> No eres tan dura como finges ser.</prosody></voice></speak>",
    'salome_narration': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'><voice name='es-CO-SalomeNeural'><prosody rate='-3%' pitch='-1Hz'>Desde la ventanilla del coche... <break time='220ms'/> veo la inmensidad del océano. <break time='340ms'/> Mi corazón latía con tanta fuerza... <break time='180ms'/> que apenas podía respirar.</prosody></voice></speak>",
    'salome_banter': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-CO'><voice name='es-CO-SalomeNeural'><prosody rate='+1%' pitch='+0Hz'>No te rayes tanto, <break time='180ms'/> vámonos antes de que esto se ponga más complicado. <break time='240ms'/> Sabes perfectamente que tengo razón.</prosody></voice></speak>",

    'alonso_confrontation': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-US'><voice name='es-US-AlonsoNeural'><prosody rate='-2%' pitch='+0Hz'>¿De verdad crees que puedes escapar de lo que sientes, Noah? <break time='280ms'/> No eres tan dura como finges ser.</prosody></voice></speak>",
    'alonso_narration': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-US'><voice name='es-US-AlonsoNeural'><prosody rate='-3%' pitch='-1Hz'>Desde la ventanilla del coche veo la inmensidad del océano. <break time='300ms'/> Mi corazón latía con tanta fuerza que apenas podía respirar.</prosody></voice></speak>",
    'alonso_banter': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-US'><voice name='es-US-AlonsoNeural'><prosody rate='+3%' pitch='+0Hz'>No te rayes tanto, vámonos antes de que esto se ponga más complicado. <break time='220ms'/> Sabes perfectamente que tengo razón.</prosody></voice></speak>",

    'elena_confrontation': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-AR'><voice name='es-AR-ElenaNeural'><prosody rate='-2%' pitch='+0Hz'>¿De verdad crees que podés escapar de lo que sentís, Noah? <break time='260ms'/> No sos tan dura como fingís ser.</prosody></voice></speak>",
    'elena_narration': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-AR'><voice name='es-AR-ElenaNeural'><prosody rate='-3%' pitch='-1Hz'>Desde la ventanilla del coche veo la inmensidad del océano. <break time='320ms'/> Mi corazón latía con tanta fuerza que apenas podía respirar.</prosody></voice></speak>",
    'elena_banter': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-AR'><voice name='es-AR-ElenaNeural'><prosody rate='+2%' pitch='+0Hz'>No te rayes tanto, vámonos antes de que esto se complique más. <break time='240ms'/> Sabés perfectamente que tengo razón.</prosody></voice></speak>",

    # Baselines for direct comparison
    'baseline_dalia_confrontation': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-MX'><voice name='es-MX-DaliaNeural'><prosody rate='-8%'>¿De verdad crees que puedes escapar de lo que sientes, Noah? No eres tan dura como finges ser.</prosody></voice></speak>",
    'baseline_jorge_confrontation': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-MX'><voice name='es-MX-JorgeNeural'><prosody rate='-8%'>¿De verdad crees que puedes escapar de lo que sientes, Noah? No eres tan dura como finges ser.</prosody></voice></speak>",
    'baseline_elvira_confrontation': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-ES'><voice name='es-ES-ElviraNeural'><prosody rate='-8%'>¿De verdad crees que puedes escapar de lo que sientes, Noah? No eres tan dura como finges ser.</prosody></voice></speak>",
    'baseline_alvaro_confrontation': "<speak version='1.0' xmlns='http://www.w3.org/2001/10/synthesis' xml:lang='es-ES'><voice name='es-ES-AlvaroNeural'><prosody rate='-8%'>¿De verdad crees que puedes escapar de lo que sientes, Noah? No eres tan dura como finges ser.</prosody></voice></speak>"
}

async def generate():
    print(f"Generating {len(SSML_LINES)} high-fidelity demonstration audio clips...")
    for key, ssml in SSML_LINES.items():
        outpath = os.path.join(OUT_DIR, f"{key}.mp3")
        voice_name = "es-CO-GonzaloNeural"
        if "salome" in key: voice_name = "es-CO-SalomeNeural"
        elif "alonso" in key: voice_name = "es-US-AlonsoNeural"
        elif "elena" in key: voice_name = "es-AR-ElenaNeural"
        elif "dalia" in key: voice_name = "es-MX-DaliaNeural"
        elif "jorge" in key: voice_name = "es-MX-JorgeNeural"
        elif "elvira" in key: voice_name = "es-ES-ElviraNeural"
        elif "alvaro" in key: voice_name = "es-ES-AlvaroNeural"
        
        try:
            comm = edge_tts.Communicate(ssml, voice_name)
            await comm.save(outpath)
            print(f" [OK] Generated {key}.mp3 ({os.path.getsize(outpath)} bytes)")
        except Exception as e:
            print(f" [FAIL] Error generating {key}: {e}")

if __name__ == "__main__":
    asyncio.run(generate())
