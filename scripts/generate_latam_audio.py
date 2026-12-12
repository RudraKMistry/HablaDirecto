import os
import asyncio
import edge_tts

BASE_AUDIO_DIR = os.path.join(os.getcwd(), 'public', 'audio')
CURRICULUM_LATAM_DIR = os.path.join(BASE_AUDIO_DIR, 'curriculum_latam')
PHONETICS_LATAM_DIR = os.path.join(BASE_AUDIO_DIR, 'phonetics_latam')

os.makedirs(CURRICULUM_LATAM_DIR, exist_ok=True)
os.makedirs(PHONETICS_LATAM_DIR, exist_ok=True)

# Ultra-Clear Latin American Neural Voices (Mexican Standard - International Spanish Benchmark)
VOICE_MALE_LATAM = "es-MX-JorgeNeural"     # Clear, articulate male voice (Nick)
VOICE_FEMALE_LATAM = "es-MX-DaliaNeural"   # Crisp, clear educational female voice (Noah / Narrator)

PEDAGOGICAL_RATE = "-12%" # Slightly slower for distinct syllable comprehension

CURRICULUM_ITEMS = [
  ("u01_01", "Desde la ventanilla del coche veo la inmensidad del océano.", VOICE_FEMALE_LATAM),
  ("u01_02", "No quiero estar aquí, lejos de mi antigua vida.", VOICE_FEMALE_LATAM),
  ("u01_03", "Todo va a salir bien, Noah, te lo prometo.", VOICE_FEMALE_LATAM),
  ("u01_04", "El aire del Pacífico huele a salitre y libertad.", VOICE_FEMALE_LATAM),
  ("u01_05", "Mi vida anterior ya no existe en esta nueva realidad.", VOICE_FEMALE_LATAM),
  ("u02_01", "La propiedad es una fortaleza moderna de cristal.", VOICE_FEMALE_LATAM),
  ("u02_02", "La terraza está suspendida directamente sobre el mar.", VOICE_FEMALE_LATAM),
  ("u02_03", "En el garaje hay varios deportivos de alta gama.", VOICE_FEMALE_LATAM),
  ("u02_04", "Mi nueva habitación tiene vistas panorámicas a la bahía.", VOICE_FEMALE_LATAM),
  ("u02_05", "Esta es tu casa a partir de hoy, Noah.", VOICE_MALE_LATAM),
  ("u03_01", "¿De verdad crees que puedes escapar de lo que sientes?", VOICE_MALE_LATAM),
  ("u03_02", "No te tengo ningún miedo, Nicholas.", VOICE_FEMALE_LATAM),
  ("u03_03", "Nicholas me miró fijamente con sus ojos azules.", VOICE_FEMALE_LATAM),
  ("u03_04", "Su presencia me incomoda más de lo que quiero admitir.", VOICE_FEMALE_LATAM),
  ("u03_05", "No sabes en el mundo en el que te estás metiendo.", VOICE_MALE_LATAM),
  ("u04_01", "Nick aceleró a fondo en la recta final.", VOICE_FEMALE_LATAM),
  ("u04_02", "Yo me sujeté al asiento con ambas manos.", VOICE_FEMALE_LATAM),
  ("u04_03", "El vehículo derrapó sobre el asfalto mojado.", VOICE_FEMALE_LATAM),
  ("u04_04", "Nick frenó a solo un palmo de la barrera.", VOICE_FEMALE_LATAM),
  ("u04_05", "Por fin respiré cuando el motor se apagó.", VOICE_FEMALE_LATAM),
  ("u05_01", "La multitud gritaba enloquecida alrededor de la pista.", VOICE_FEMALE_LATAM),
  ("u05_02", "Te dije que no vinieras aquí esta noche.", VOICE_MALE_LATAM),
  ("u05_03", "Tú no me das órdenes, Nicholas.", VOICE_FEMALE_LATAM),
  ("u05_04", "La bandera cayó y los motores rugieron al unísono.", VOICE_FEMALE_LATAM),
  ("u05_05", "En el fondo, yo sabía que Nick no iba a perder.", VOICE_FEMALE_LATAM),
  ("u06_01", "Mientras él hablaba, yo sentía un nudo en la garganta.", VOICE_FEMALE_LATAM),
  ("u06_02", "De pronto, sentí su mano rozando la mía.", VOICE_FEMALE_LATAM),
  ("u06_03", "La casa estaba en completo silencio a las dos de la madrugada.", VOICE_FEMALE_LATAM),
  ("u06_04", "Nick entró en la habitación sin hacer ruido.", VOICE_FEMALE_LATAM),
  ("u06_05", "Yo dormía cuando la puerta se abrió.", VOICE_FEMALE_LATAM),
  ("u07_01", "Nick se me acercó hasta que apenas quedó espacio entre nosotros.", VOICE_FEMALE_LATAM),
  ("u07_02", "Él me lo dijo al oído con voz ronca.", VOICE_FEMALE_LATAM),
  ("u07_03", "Noah se apartó como si mi tacto quemara.", VOICE_MALE_LATAM),
  ("u07_04", "Intenté mirarlo a los ojos sin vacilar.", VOICE_FEMALE_LATAM),
  ("u07_05", "No me mires de esa manera si no vas a quedarte.", VOICE_MALE_LATAM),
  ("u08_01", "—No eres tan dura como finges ser, Noah —dijo Nick con una sonrisa ladina.", VOICE_MALE_LATAM),
  ("u08_02", "—Aléjate de mí, Nicholas —le advertí mientras retrocedía un paso.", VOICE_FEMALE_LATAM),
  ("u08_03", "—¿Y si no quiero alejarme? —preguntó él acortando la distancia.", VOICE_MALE_LATAM),
  ("u08_04", "—Estás completamente loco —respondí sintiendo que mi pulso se aceleraba.", VOICE_FEMALE_LATAM),
  ("u08_05", "—Tal vez, pero tú estás aquí conmigo ahora —murmuró él antes de marcharse.", VOICE_MALE_LATAM),
  ("u09_01", "Ese tío es peligroso y tú estás jugando con fuego, tía.", VOICE_FEMALE_LATAM),
  ("u09_02", "Me da igual lo que digan, no voy a dejar que me intimide un niñato rico.", VOICE_FEMALE_LATAM),
  ("u09_03", "Las carreras ilegales son una locura total en este barrio.", VOICE_FEMALE_LATAM),
  ("u09_04", "No te rayes tanto, Jenna, solo fue una discusión sin importancia.", VOICE_FEMALE_LATAM),
  ("u09_05", "Vámonos de fiesta antes de que esto se ponga más chungo.", VOICE_FEMALE_LATAM),
  ("u10_01", "Miré hacia el océano por última vez antes de entrar en la mansión Leister.", VOICE_FEMALE_LATAM),
  ("u10_02", "Nick me miraba fijamente desde las sombras del porche iluminado.", VOICE_MALE_LATAM),
  ("u10_03", "Sabía perfectamente que mi vida tranquila acababa de terminar para siempre.", VOICE_FEMALE_LATAM),
  ("u10_04", "Si das un solo paso más hacia mí, no habrá vuelta atrás, Noah.", VOICE_MALE_LATAM),
  ("u10_05", "Dí el paso hacia él sin pestañear ni un solo segundo.", VOICE_FEMALE_LATAM),
]

PHONETICS_ITEMS = [
  # 5 Pure Vowels
  ("vowel_A", "A"),
  ("vowel_E", "E"),
  ("vowel_I", "I"),
  ("vowel_O", "O"),
  ("vowel_U", "U"),
  ("word_ala", "ala"),
  ("word_eco", "eco"),
  ("word_isla", "isla"),
  ("word_ojo", "ojo"),
  ("word_uva", "uva"),
  # Minimal pairs
  ("word_cara", "cara"),
  ("word_casa", "casa"),
  ("word_peso", "peso"),
  ("word_piso", "piso"),
  ("word_vino", "vino"),
  ("word_vano", "vano"),
  ("word_moto", "moto"),
  ("word_mata", "mata"),
  ("word_cura", "cura"),
  # 27 Alphabet Letters (Latin American seseo: Ce = /se/, Zeta = /seta/)
  ("let_A", "A. Amor."),
  ("let_B", "Be. Beso."),
  ("let_C", "Ce. Casa. Cielo."),
  ("let_D", "De. Duda."),
  ("let_E", "E. Escapar."),
  ("let_F", "Efe. Fuerza."),
  ("let_G", "Ge. Gato. Gente."),
  ("let_H", "Hache. Hablar."),
  ("let_I", "I. Ira."),
  ("let_J", "Jota. Jurar."),
  ("let_K", "Ka. Kilo."),
  ("let_L", "Ele. Luna."),
  ("let_M", "Eme. Madre."),
  ("let_N", "Ene. Noche."),
  ("let_n_tilde", "Eñe. Sueño."),
  ("let_O", "O. Oscuro."),
  ("let_P", "Pe. Piel."),
  ("let_Q", "Cu. Querer."),
  ("let_R", "Erre. Pero. Perro."),
  ("let_S", "Ese. Secreto."),
  ("let_T", "Te. Tierra."),
  ("let_U", "U. Único."),
  ("let_V", "Uve. Verdad."),
  ("let_W", "Doble u. Web."),
  ("let_X", "Equis. Éxito."),
  ("let_Y", "Ye. Ya."),
  ("let_Z", "Zeta. Zona."),
  # Test phrases
  ("test_dialogue_nick", "¿De verdad crees que puedes escapar de lo que sientes, Noah?", VOICE_MALE_LATAM),
  ("test_dialogue_noah", "No te tengo ningún miedo, Nicholas.", VOICE_FEMALE_LATAM),
  ("scene_mansion_arrival_short", "El coche se detuvo frente a las imponentes verjas de la propiedad. Miré a través de la ventanilla tintada.", VOICE_FEMALE_LATAM),
]

async def generate_item(outpath, text, voice, rate):
  comm = edge_tts.Communicate(text, voice, rate=rate)
  await comm.save(outpath)

async def main():
  print("Generating Latin American crystal-clear audio library...")
  tasks = []
  
  # Curriculum
  for item_id, text, voice in CURRICULUM_ITEMS:
    outpath = os.path.join(CURRICULUM_LATAM_DIR, f"{item_id}.mp3")
    tasks.append(generate_item(outpath, text, voice, PEDAGOGICAL_RATE))
    
  # Phonetics
  for item in PHONETICS_ITEMS:
    if len(item) == 2:
      item_id, text = item
      voice = VOICE_FEMALE_LATAM
    else:
      item_id, text, voice = item
    outpath = os.path.join(PHONETICS_LATAM_DIR, f"{item_id}.mp3")
    tasks.append(generate_item(outpath, text, voice, PEDAGOGICAL_RATE))

  await asyncio.gather(*tasks)
  print("Latin American crystal-clear library generated successfully!")

if __name__ == "__main__":
  asyncio.run(main())
