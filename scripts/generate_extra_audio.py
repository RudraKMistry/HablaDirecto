import os
import asyncio
import edge_tts

BASE_AUDIO_DIR = os.path.join(os.getcwd(), 'public', 'audio')
PHONETICS_DIR = os.path.join(BASE_AUDIO_DIR, 'phonetics')
SCENES_DIR = os.path.join(BASE_AUDIO_DIR, 'scenes')

os.makedirs(PHONETICS_DIR, exist_ok=True)
os.makedirs(SCENES_DIR, exist_ok=True)

VOICE_NICK = "es-ES-AlvaroNeural"      # Male Castilian
VOICE_NOAH = "es-ES-ElviraNeural"      # Female Castilian Narrator

EXTRA_ITEMS = [
  # Letter Eñe fix
  (PHONETICS_DIR, "let_n_tilde", "Eñe. Sueño.", VOICE_NOAH),
  (PHONETICS_DIR, "let_ene", "Eñe. Sueño.", VOICE_NOAH),

  # Syllables (individual syllables)
  (PHONETICS_DIR, "syl_he", "he", VOICE_NOAH),
  (PHONETICS_DIR, "syl_la", "la", VOICE_NOAH),
  (PHONETICS_DIR, "syl_do", "do", VOICE_NOAH),
  (PHONETICS_DIR, "syl_es", "es", VOICE_NOAH),
  (PHONETICS_DIR, "syl_ca", "ca", VOICE_NOAH),
  (PHONETICS_DIR, "syl_par", "par", VOICE_NOAH),
  (PHONETICS_DIR, "syl_cons", "cons", VOICE_NOAH),
  (PHONETICS_DIR, "syl_truc", "truc", VOICE_NOAH),
  (PHONETICS_DIR, "syl_cion", "ción", VOICE_NOAH),
  (PHONETICS_DIR, "syl_gri", "gri", VOICE_NOAH),
  (PHONETICS_DIR, "syl_mas", "mas", VOICE_NOAH),
  (PHONETICS_DIR, "syl_si", "si", VOICE_NOAH),
  (PHONETICS_DIR, "syl_len", "len", VOICE_NOAH),
  (PHONETICS_DIR, "syl_cio", "cio", VOICE_NOAH),
  (PHONETICS_DIR, "syl_co", "co", VOICE_NOAH),
  (PHONETICS_DIR, "syl_ra", "ra", VOICE_NOAH),
  (PHONETICS_DIR, "syl_zon", "zón", VOICE_NOAH),

  # Additional Diphthong / Hiatus words
  (PHONETICS_DIR, "word_rey", "rey", VOICE_NOAH),
  (PHONETICS_DIR, "word_hoy", "hoy", VOICE_NOAH),
  (PHONETICS_DIR, "word_hay", "hay", VOICE_NOAH),
  (PHONETICS_DIR, "word_viaje", "viaje", VOICE_NOAH),
  (PHONETICS_DIR, "word_miedo", "miedo", VOICE_NOAH),
  (PHONETICS_DIR, "word_patio", "patio", VOICE_NOAH),
  (PHONETICS_DIR, "word_cuando", "cuándo", VOICE_NOAH),
  (PHONETICS_DIR, "word_fuego", "fuego", VOICE_NOAH),
  (PHONETICS_DIR, "word_vacuo", "vacuo", VOICE_NOAH),
  (PHONETICS_DIR, "word_cama", "cama", VOICE_NOAH),
  (PHONETICS_DIR, "word_cena", "cena", VOICE_NOAH),
  (PHONETICS_DIR, "word_cielo", "cielo", VOICE_NOAH),
  (PHONETICS_DIR, "word_hacer", "hacer", VOICE_NOAH),
  (PHONETICS_DIR, "word_zapato", "zapato", VOICE_NOAH),
  (PHONETICS_DIR, "word_azul", "azul", VOICE_NOAH),
  (PHONETICS_DIR, "word_gato", "gato", VOICE_NOAH),
  (PHONETICS_DIR, "word_gota", "gota", VOICE_NOAH),
  (PHONETICS_DIR, "word_gusto", "gusto", VOICE_NOAH),
  (PHONETICS_DIR, "word_gente", "gente", VOICE_NOAH),
  (PHONETICS_DIR, "word_girar", "girar", VOICE_NOAH),
  (PHONETICS_DIR, "word_proteger", "proteger", VOICE_NOAH),
  (PHONETICS_DIR, "word_guitarra", "guitarra", VOICE_NOAH),
  (PHONETICS_DIR, "word_conseguir", "conseguir", VOICE_NOAH),
  (PHONETICS_DIR, "word_bilingue", "bilingüe", VOICE_NOAH),
  (PHONETICS_DIR, "word_pinguino", "pingüino", VOICE_NOAH),
  (PHONETICS_DIR, "word_basta", "basta", VOICE_NOAH),
  (PHONETICS_DIR, "word_vasta", "vasta", VOICE_NOAH),
  (PHONETICS_DIR, "word_hielo", "hielo", VOICE_NOAH),
  (PHONETICS_DIR, "word_alcohol", "alcohol", VOICE_NOAH),

  # Sandbox Presets
  (PHONETICS_DIR, "preset_noah_no_siente_el_miedo", "Noah no siente el miedo.", VOICE_NOAH),
  (PHONETICS_DIR, "preset_nick_miro_a_los_ojos", "Nick miró a los ojos.", VOICE_NICK),
  (PHONETICS_DIR, "preset_sientes_la_verdad", "¿Sientes la verdad?", VOICE_NICK),
  (PHONETICS_DIR, "preset_no_escapes_de_la_mansion", "¡No escapes de la mansión!", VOICE_NICK),

  # Sandbox Tokens
  (PHONETICS_DIR, "token_noah", "Noah", VOICE_NOAH),
  (PHONETICS_DIR, "token_nick", "Nick", VOICE_NICK),
  (PHONETICS_DIR, "token_siento", "siento", VOICE_NOAH),
  (PHONETICS_DIR, "token_escapo", "escapó", VOICE_NOAH),
  (PHONETICS_DIR, "token_escapa", "escapa", VOICE_NOAH),
  (PHONETICS_DIR, "token_no", "no", VOICE_NOAH),
  (PHONETICS_DIR, "token_el_miedo", "el miedo", VOICE_NOAH),
  (PHONETICS_DIR, "token_la_verdad", "la verdad", VOICE_NOAH),
  (PHONETICS_DIR, "token_de_la_mansion", "de la mansión", VOICE_NOAH),
  (PHONETICS_DIR, "token_a_los_ojos", "a los ojos", VOICE_NOAH),

  # Scene Reader Passages
  (SCENES_DIR, "scene_mansion_arrival", 
   "El coche se detuvo frente a las imponentes verjas de la propiedad. Miré a través de la ventanilla tintada con el corazón en un puño. Aquello no era una casa; era un palacio de cristal y hormigón suspendido sobre los acantilados del Pacífico. Bienvenida a tu nueva vida, Noah, dijo mi madre, intentando disimular el nerviosismo que delataba el temblor de sus manos.",
   VOICE_NOAH),
  (SCENES_DIR, "scene_mansion_arrival_short", 
   "El coche se detuvo frente a las imponentes verjas de la propiedad. Miré a través de la ventanilla tintada.",
   VOICE_NOAH),

  # Test Harness Audio
  (BASE_AUDIO_DIR, "test_dialogue_nick", "¿De verdad crees que puedes escapar de lo que sientes, Noah?", VOICE_NICK),
  (BASE_AUDIO_DIR, "test_dialogue_noah", "No te tengo ningún miedo, Nicholas.", VOICE_NOAH),
]

async def generate_single(directory, filename, text, voice):
  outpath = os.path.join(directory, f"{filename}.mp3")
  if os.path.exists(outpath) and os.path.getsize(outpath) > 1000:
    return
  print(f"Generating: {filename}.mp3 using {voice}...")
  communicate = edge_tts.Communicate(text, voice)
  await communicate.save(outpath)
  print(f"Done: {filename}.mp3")

async def main():
  tasks = [generate_single(d, fn, txt, v) for d, fn, txt, v in EXTRA_ITEMS]
  await asyncio.gather(*tasks)
  print("All extra neural audio files generated successfully!")

if __name__ == "__main__":
  asyncio.run(main())
