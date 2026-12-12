import os
import asyncio
import edge_tts

PHONETICS_LATAM_DIR = os.path.join(os.getcwd(), 'public', 'audio', 'phonetics_latam')
os.makedirs(PHONETICS_LATAM_DIR, exist_ok=True)

VOICE_FEMALE_LATAM = "es-MX-DaliaNeural"
VOICE_MALE_LATAM = "es-MX-JorgeNeural"
PEDAGOGICAL_RATE = "-12%"

PHONETICS_ITEMS = [
  # Chameleon
  ("word_querer", "querer"),
  ("word_quimica", "química"),
  ("word_correr", "correr"),
  ("word_culpa", "culpa"),
  ("word_gastar", "gastar"),
  ("word_guerra", "guerra"),
  ("word_guia", "guía"),
  ("word_golpe", "golpe"),
  ("word_guardar", "guardar"),
  ("word_verguenza", "vergüenza"),
  ("word_pero", "pero"),
  ("word_perro", "perro"),
  ("word_caro", "caro"),
  ("word_carro", "carro"),
  ("word_rosa", "Rosa"),
  ("word_tubo", "tubo"),
  ("word_tuvo", "tuvo"),
  ("word_hola", "hola"),
  ("word_ahora", "ahora"),
  # Hiatus & Diphthongs
  ("word_aire", "aire"),
  ("word_peine", "peine"),
  ("word_oigo", "oigo"),
  ("word_hacia", "hacia"),
  ("word_siente", "siente"),
  ("word_miro", "miró"),
  ("word_agua", "agua"),
  ("word_puede", "puede"),
  ("word_cuota", "cuota"),
  ("word_teatro", "teatro"),
  ("word_poema", "poema"),
  ("word_caos", "caos"),
  ("word_tio", "tío"),
  ("word_pais", "país"),
  ("word_maria", "María"),
  ("word_latia", "latía"),
  ("word_rey", "rey"),
  ("word_hoy", "hoy"),
  ("word_hay", "hay"),
  ("word_viaje", "viaje"),
  ("word_miedo", "miedo"),
  ("word_patio", "patio"),
  ("word_cuando", "cuándo"),
  ("word_fuego", "fuego"),
  ("word_vacuo", "vacuo"),
  # Syllables
  ("word_helado", "helado"),
  ("word_escapar", "escapar"),
  ("word_construccion", "construcción"),
  ("word_lagrimas", "lágrimas"),
  ("word_silencio", "silencio"),
  ("word_corazon", "corazón"),
  # Stress
  ("word_hablar", "hablar"),
  ("word_pared", "pared"),
  ("word_reloj", "reloj"),
  ("word_madrid", "Madrid"),
  ("word_cafe", "café"),
  ("word_esta", "está"),
  ("word_quizas", "quizás"),
  ("word_libro", "libro"),
  ("word_tienen", "tienen"),
  ("word_escapas", "escapas"),
  ("word_sientes", "sientes"),
  ("word_facil", "fácil"),
  ("word_arbol", "árbol"),
  ("word_dificil", "difícil"),
  ("word_carcel", "cárcel"),
  ("word_lider", "líder"),
  ("word_musica", "música"),
  ("word_rapido", "rápido"),
  ("word_peligro", "peligro"),
  ("word_ultimo", "último"),
  ("word_telefono", "teléfono"),
  # Connected Speech & Sinalefa
  ("sin_de_acuerdo", "de acuerdo"),
  ("sin_su_amigo", "su amigo"),
  ("sin_no_esta_aqui", "no está aquí"),
  ("sin_lo_que_sientes", "lo que sientes"),
  # Presets
  ("preset_noah_no_siente_el_miedo", "Noah no siente el miedo."),
  ("preset_nick_miro_a_los_ojos", "Nick miró a los ojos."),
  ("preset_sientes_la_verdad", "¿Sientes la verdad?"),
  ("preset_no_escapes_de_la_mansion", "¡No escapes de la mansión!"),
]

async def generate_single(item_id, text):
  outpath = os.path.join(PHONETICS_LATAM_DIR, f"{item_id}.mp3")
  if os.path.exists(outpath):
    return
  voice = VOICE_MALE_LATAM if 'nick' in item_id or 'sientes_la_verdad' in item_id else VOICE_FEMALE_LATAM
  comm = edge_tts.Communicate(text, voice, rate=PEDAGOGICAL_RATE)
  await comm.save(outpath)

async def main():
  print("Generating remaining Latin American phonetics clips...")
  tasks = [generate_single(item_id, text) for item_id, text in PHONETICS_ITEMS]
  await asyncio.gather(*tasks)
  print("Done!")

if __name__ == "__main__":
  asyncio.run(main())
