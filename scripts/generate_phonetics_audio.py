import os
import asyncio
import edge_tts

PHONETICS_DIR = os.path.join(os.getcwd(), 'public', 'audio', 'phonetics')
os.makedirs(PHONETICS_DIR, exist_ok=True)

VOICE = "es-ES-ElviraNeural"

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
  # 27 Alphabet Letters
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
  ("let_Ñ", "Eñe. Sueño."),
  ("let_O", "O. Oscuro."),
  ("let_P", "Pe. Piel."),
  ("let_Q", "Cu. Querer."),
  ("let_R", "Erre. Pero. Perro."),
  ("let_S", "Ese. Secreto."),
  ("let_T", "Te. Tierra."),
  ("let_U", "U. Único."),
  ("let_V", "Uve. Verdad."),
  ("let_W", "Uve doble. Web."),
  ("let_X", "Equis. Éxito."),
  ("let_Y", "I griega. Ya."),
  ("let_Z", "Zeta. Zona."),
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
  # Sinalefa
  ("sin_de_acuerdo", "de acuerdo"),
  ("sin_su_amigo", "su amigo"),
  ("sin_no_esta_aqui", "no está aquí"),
  ("sin_lo_que_sientes", "lo que sientes")
]

async def generate_single(text, voice, outpath):
  communicate = edge_tts.Communicate(text, voice)
  await communicate.save(outpath)

async def main():
  print("Generating Phonetics neural audio clips...")
  for item_id, text in PHONETICS_ITEMS:
    outpath = os.path.join(PHONETICS_DIR, f"{item_id}.mp3")
    if not os.path.exists(outpath):
      await generate_single(text, VOICE, outpath)
      print(f"Generated phonetics: {item_id}.mp3")
  print("All Phonetics clips generated successfully!")

if __name__ == "__main__":
  asyncio.run(main())
