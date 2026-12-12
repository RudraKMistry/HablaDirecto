import asyncio
import edge_tts
import os
import hashlib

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

# The 50 core curriculum sentences from Mercedes Ron's Culpables
CURRICULUM_TEXTS = [
    "Desde la ventanilla del coche veo la inmensidad del océano.",
    "No quiero estar aquí, lejos de mi antigua vida.",
    "Todo va a salir bien, Noah, te lo prometo.",
    "El aire del Pacífico huele a salitre y libertad.",
    "Mi vida anterior ya no existe en esta nueva realidad.",
    "La propiedad es una fortaleza moderna de cristal.",
    "La terraza está suspendida directamente sobre el mar.",
    "En el garaje hay varios deportivos de alta gama.",
    "Mi nueva habitación tiene vistas panorámicas a la bahía.",
    "Esta es tu casa a partir de hoy, Noah.",
    "¿De verdad crees que puedes escapar de lo que sientes?",
    "No te tengo ningún miedo, Nicholas.",
    "Nicholas me miró fijamente con sus ojos azules.",
    "Su presencia me incomoda más de lo que quiero admitir.",
    "No sabes en el mundo en el que te estás metiendo.",
    "Nick aceleró a fondo en la recta final.",
    "Yo me sujeté al asiento con ambas manos.",
    "El vehículo derrapó sobre el asfalto mojado.",
    "Nick frenó a solo un palmo de la barrera.",
    "Por fin respiré cuando el motor se apagó.",
    "La multitud gritaba enloquecida alrededor de la pista.",
    "Te dije que no vinieras aquí esta noche.",
    "Tú no me das órdenes, Nicholas.",
    "La bandera cayó y los motores rugieron al unísono.",
    "En el fondo, yo sabía que Nick no iba a perder.",
    "Mientras él hablaba, yo sentía un nudo en la garganta.",
    "De pronto, sentí su mano rozando la mía.",
    "La casa estaba en completo silencio a las dos de la madrugada.",
    "Nick entró en la habitación sin hacer ruido.",
    "Yo dormía cuando la puerta se abrió.",
    "Nick se me acercó hasta que apenas quedó espacio entre nosotros.",
    "Él me lo dijo al oído con voz ronca.",
    "Noah se apartó como si mi tacto quemara.",
    "Intenté mirarlo a los ojos sin vacilar.",
    "No me mires de esa manera si no vas a quedarte.",
    "El corazón me latía con una fuerza descontrolada.",
    "Por un segundo, me faltó el aire en los pulmones.",
    "Me estás volviendo loco, Noah.",
    "No podía permitirme caer en sus redes otra vez.",
    "Te juro que nadie va a hacerte daño mientras yo esté aquí.",
    "Ese coche nuevo mola muchísimo, hermano.",
    "Estoy segura de que vas a flipar cuando lo veas correr.",
    "Ni de coña voy a subirme a ese coche contigo.",
    "Haz lo que quieras, yo paso de discutir contigo.",
    "Oye, tío, prepárate para perder tu dinero esta noche.",
    "En aquel instante comprendí que el verdadero peligro no estaba en las carreras.",
    "El verdadero peligro era Nicholas Leister y lo que provocaba en mí.",
    "No te vayas, Noah. Quédate conmigo.",
    "Nuestras miradas se cruzaron en la oscuridad de la noche.",
    "Y por primera vez en mi vida, no me importó romper todas las reglas."
]

# Common phonetics pure vowels and words
PHONETICS_TEXTS = [
    "A", "E", "I", "O", "U",
    "ala", "eco", "isla", "ojo", "uva",
    "cara", "casa", "peso", "piso", "vino", "vano", "boca", "foco", "muro", "puro"
]

# Scene 1 core sentences
SCENE_TEXTS = [
    "El coche se detuvo frente a las imponentes verjas de la propiedad.",
    "Mi madre me miró de reojo con una sonrisa forzada en los labios.",
    "El sol de California caía con fuerza sobre el asfalto caliente.",
    "Las puertas automáticas se abrieron sin emitir el menor sonido.",
    "William Leister nos esperaba de pie en lo alto de la escalinata de mármol.",
    "Una brisa salina llegaba directamente desde el océano Pacífico.",
    "Sentí una punzada en el estómago al bajar del vehículo.",
    "La arquitectura de la casa era impresionante, toda de cristal y hormigón blanco.",
    "Rafaella entrelazó sus dedos con los míos buscando transmitir calma.",
    "Apenas reconocía a mi madre con aquella ropa tan elegante.",
    "El mayordomo recogió nuestro modesto equipaje del maletero.",
    "Mi vida anterior en Toronto parecía haber quedado a años luz de distancia.",
    "Un rugido ensordecedor interrumpió el silencio del mediodía.",
    "Un deportivo negro mate frenó bruscamente a escasos metros de nosotros.",
    "El motor continuó bramando durante unos segundos antes de apagarse por completo.",
    "La puerta del conductor se abrió de golpe bajo la intensa luz del sol.",
    "Nicholas Leister bajó del vehículo con absoluta indiferencia.",
    "Sus ojos azules se clavaron en mí con una frialdad demoledora."
]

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

async def generate_item(sem, voice_id, cfg, text):
    clean = sanitize(text)
    rate = cfg['rate']
    pitch = cfg['pitch']
    voice = cfg['voice']

    key = f"{voice_id}|{voice}|{rate}|{pitch}|{clean}"
    h = hashlib.sha1(key.encode('utf-8')).hexdigest()
    out_file = os.path.join(CACHE_DIR, f"{voice_id}_{h}.mp3")

    if os.path.exists(out_file) and os.path.getsize(out_file) > 1000:
        return True

    async with sem:
        try:
            comm = edge_tts.Communicate(clean, voice, rate=rate, pitch=pitch)
            await comm.save(out_file)
            return True
        except Exception as e:
            print(f"Error {voice_id}: {e}")
            return False

async def main():
    sem = asyncio.Semaphore(6)
    all_texts = list(set(CURRICULUM_TEXTS + PHONETICS_TEXTS + SCENE_TEXTS))
    
    # Priority for Víctor and Montserrat (the user's chosen voices)
    priority_voices = ['victor', 'montserrat']
    tasks = []
    for vid in priority_voices:
        cfg = VOICE_CONFIGS[vid]
        for t in all_texts:
            tasks.append(generate_item(sem, vid, cfg, t))

    print(f"Pre-populating {len(tasks)} audio clips for Víctor and Montserrat...")
    results = await asyncio.gather(*tasks)
    print(f"Successfully generated/cached {sum(1 for r in results if r)} / {len(tasks)} clips!")

if __name__ == '__main__':
    asyncio.run(main())
