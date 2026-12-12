import os
import asyncio
import edge_tts

# Audio Output Directories
BASE_AUDIO_DIR = os.path.join(os.getcwd(), 'public', 'audio')
PHONETICS_DIR = os.path.join(BASE_AUDIO_DIR, 'phonetics')
CURRICULUM_DIR = os.path.join(BASE_AUDIO_DIR, 'curriculum')

os.makedirs(PHONETICS_DIR, exist_ok=True)
os.makedirs(CURRICULUM_DIR, exist_ok=True)

# Neural Voices
VOICE_MALE = "es-ES-AlvaroNeural"      # Nick, Lion, Dan
VOICE_FEMALE = "es-ES-ElviraNeural"    # Noah, Jenna, Narrator
VOICE_PHONETICS = "es-ES-ElviraNeural" # Phonetics teacher

CURRICULUM_ITEMS = [
  # Unit 1
  ("u01_01", "Desde la ventanilla del coche veo la inmensidad del océano.", VOICE_FEMALE),
  ("u01_02", "No quiero estar aquí, lejos de mi antigua vida.", VOICE_FEMALE),
  ("u01_03", "Todo va a salir bien, Noah, te lo prometo.", VOICE_FEMALE),
  ("u01_04", "El aire del Pacífico huele a salitre y libertad.", VOICE_FEMALE),
  ("u01_05", "Mi vida anterior ya no existe en esta nueva realidad.", VOICE_FEMALE),
  # Unit 2
  ("u02_01", "La propiedad es una fortaleza moderna de cristal.", VOICE_FEMALE),
  ("u02_02", "La terraza está suspendida directamente sobre el mar.", VOICE_FEMALE),
  ("u02_03", "En el garaje hay varios deportivos de alta gama.", VOICE_FEMALE),
  ("u02_04", "Mi nueva habitación tiene vistas panorámicas a la bahía.", VOICE_FEMALE),
  ("u02_05", "Esta es tu casa a partir de hoy, Noah.", VOICE_MALE),
  # Unit 3
  ("u03_01", "¿De verdad crees que puedes escapar de lo que sientes?", VOICE_MALE),
  ("u03_02", "No te tengo ningún miedo, Nicholas.", VOICE_FEMALE),
  ("u03_03", "Nicholas me miró fijamente con sus ojos azules.", VOICE_FEMALE),
  ("u03_04", "Su presencia me incomoda más de lo que quiero admitir.", VOICE_FEMALE),
  ("u03_05", "No sabes en el mundo en el que te estás metiendo.", VOICE_MALE),
  # Unit 4
  ("u04_01", "Nick aceleró a fondo en la recta final.", VOICE_FEMALE),
  ("u04_02", "Yo me sujeté al asiento con ambas manos.", VOICE_FEMALE),
  ("u04_03", "El vehículo derrapó sobre el asfalto mojado.", VOICE_FEMALE),
  ("u04_04", "Nick frenó a solo un palmo de la barrera.", VOICE_FEMALE),
  ("u04_05", "Por fin respiré cuando el motor se apagó.", VOICE_FEMALE),
  # Unit 5
  ("u05_01", "La multitud gritaba enloquecida alrededor de la pista.", VOICE_FEMALE),
  ("u05_02", "Te dije que no vinieras aquí esta noche.", VOICE_MALE),
  ("u05_03", "Tú no me das órdenes, Nicholas.", VOICE_FEMALE),
  ("u05_04", "La bandera cayó y los motores rugieron al unísono.", VOICE_FEMALE),
  ("u05_05", "En el fondo, yo sabía que Nick no iba a perder.", VOICE_FEMALE),
  # Unit 6
  ("u06_01", "Mientras él hablaba, yo sentía un nudo en la garganta.", VOICE_FEMALE),
  ("u06_02", "De pronto, sentí su mano rozando la mía.", VOICE_FEMALE),
  ("u06_03", "La casa estaba en completo silencio a las dos de la madrugada.", VOICE_FEMALE),
  ("u06_04", "Nick entró en la habitación sin hacer ruido.", VOICE_FEMALE),
  ("u06_05", "Yo dormía cuando la puerta se abrió.", VOICE_FEMALE),
  # Unit 7
  ("u07_01", "Nick se me acercó hasta que apenas quedó espacio entre nosotros.", VOICE_FEMALE),
  ("u07_02", "Él me lo dijo al oído con voz ronca.", VOICE_FEMALE),
  ("u07_03", "Noah se apartó como si mi tacto quemara.", VOICE_MALE),
  ("u07_04", "Intenté mirarlo a los ojos sin vacilar.", VOICE_FEMALE),
  ("u07_05", "No me mires de esa manera si no vas a quedarte.", VOICE_MALE),
  # Unit 8
  ("u08_01", "El corazón me latía con una fuerza descontrolada.", VOICE_FEMALE),
  ("u08_02", "Por un segundo, me faltó el aire en los pulmones.", VOICE_FEMALE),
  ("u08_03", "Me estás volviendo loco, Noah.", VOICE_MALE),
  ("u08_04", "No podía permitirme caer en sus redes otra vez.", VOICE_FEMALE),
  ("u08_05", "Te juro que nadie va a hacerte daño mientras yo esté aquí.", VOICE_MALE),
  # Unit 9
  ("u09_01", "Ese coche nuevo mola muchísimo, hermano.", VOICE_MALE),
  ("u09_02", "Estoy segura de que vas a flipar cuando lo veas correr.", VOICE_FEMALE),
  ("u09_03", "Ni de coña voy a subirme a ese coche contigo.", VOICE_FEMALE),
  ("u09_04", "Haz lo que quieras, yo paso de discutir contigo.", VOICE_MALE),
  ("u09_05", "Oye, tío, prepárate para perder tu dinero esta noche.", VOICE_MALE),
  # Unit 10
  ("u10_01", "En aquel instante comprendí que el verdadero peligro no estaba en las carreras.", VOICE_FEMALE),
  ("u10_02", "El verdadero peligro era Nicholas Leister y lo que provocaba en mí.", VOICE_FEMALE),
  ("u10_03", "No te vayas, Noah. Quédate conmigo.", VOICE_MALE),
  ("u10_04", "Nuestras miradas se cruzaron en la oscuridad de la noche.", VOICE_FEMALE),
  ("u10_05", "Y por primera vez en mi vida, no me importó romper todas las reglas.", VOICE_FEMALE),
]

async def generate_single(text, voice, outpath):
  communicate = edge_tts.Communicate(text, voice)
  await communicate.save(outpath)

async def main():
  print("Generating 50 Culpables Curriculum neural audio clips...")
  for item_id, text, voice in CURRICULUM_ITEMS:
    outpath = os.path.join(CURRICULUM_DIR, f"{item_id}.mp3")
    if not os.path.exists(outpath):
      await generate_single(text, voice, outpath)
      print(f"Generated: {item_id}.mp3 ({voice})")
  print("All 50 Curriculum clips generated successfully!")

if __name__ == "__main__":
  asyncio.run(main())
