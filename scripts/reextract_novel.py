import pymupdf
import re
import json
import sys

# High-frequency verb inflection dictionaries for YA past tenses
PRETERITE_LEMMAS = {
    'detuvo': ('detenerse', 'stopped / came to a halt', 'Pretérito: acción puntual'),
    'miré': ('mirar', 'I looked', 'Pretérito: acto concreto de mirar'),
    'miró': ('mirar', 'he/she looked', 'Pretérito: mirada súbita'),
    'dijo': ('decir', 'said', 'Pretérito: intervención de habla'),
    'abrí': ('abrir', 'I opened', 'Pretérito: acción voluntaria'),
    'abrió': ('abrir', 'he/she opened', 'Pretérito: acción física'),
    'bajé': ('bajar', 'I stepped down', 'Pretérito: desplazamiento'),
    'bajó': ('bajar', 'he/she descended', 'Pretérito: movimiento puntual'),
    'comprendí': ('comprender', 'I realized / understood', 'Pretérito: epifanía repentina'),
    'llegamos': ('llegar', 'we arrived', 'Pretérito: culminación del viaje'),
    'entramos': ('entrar', 'we entered', 'Pretérito: cruzar el umbral'),
    'clavó': ('clavar', 'locked / fixed intently', 'Pretérito: fijar la mirada'),
    'preguntó': ('preguntar', 'asked', 'Pretérito: habla'),
    'acercó': ('acercarse', 'approached', 'Pretérito: invasión del espacio'),
    'sentí': ('sentir', 'I felt (sudden)', 'Pretérito: punzada repentina'),
    'aparté': ('apartar', 'I moved away / looked away', 'Pretérito: resistencia'),
    'rugió': ('rugir', 'roared', 'Pretérito: estallido acústico'),
    'aceleró': ('acelerar', 'accelerated', 'Pretérito: velocidad'),
    'soltó': ('soltar', 'let out', 'Pretérito: estallido de emoción'),
    'tomó': ('tomar', 'took', 'Pretérito: contacto físico'),
    'pude': ('poder', 'I was able / could', 'Pretérito: posibilidad en momento puntual'),
    'acabamos': ('acabar', 'we ended up', 'Pretérito: resultado'),
    'pasaron': ('pasar', 'passed', 'Pretérito: tiempo transcurrido'),
    'recibí': ('recibir', 'I received', 'Pretérito: evento concreto'),
    'escuché': ('escuchar', 'I heard', 'Pretérito: percepción acústica'),
    'respondió': ('responder', 'replied', 'Pretérito: respuesta verbal'),
    'cerró': ('cerrar', 'closed', 'Pretérito: acción puntual'),
    'puso': ('poner', 'put / placed', 'Pretérito: acción puntual')
}

IMPERFECT_LEMMAS = {
    'era': ('ser', 'was', 'Imperfecto: cualidad descriptiva permanente'),
    'eran': ('ser', 'were', 'Imperfecto: cualidad continua'),
    'estaba': ('estar', 'was', 'Imperfecto: estado transitorio continuo'),
    'estaban': ('estar', 'were', 'Imperfecto: estado en el fondo'),
    'subía': ('subir', 'was rolling up / was climbing', 'Imperfecto: acción repetitiva en progreso'),
    'bajaba': ('bajar', 'was rolling down / was descending', 'Imperfecto: acción continuada'),
    'podía': ('poder', 'could / was able', 'Imperfecto: estado continuo de capacidad'),
    'tenía': ('tener', 'had', 'Imperfecto: posesión o estado mantenido'),
    'hacía': ('hacer', 'made / was making', 'Imperfecto: influencia prolongada'),
    'conseguía': ('conseguir', 'managed / was achieving', 'Imperfecto: proceso en curso'),
    'parecía': ('parecer', 'seemed', 'Imperfecto: impresión continua'),
    'llevaba': ('llevar', 'was wearing', 'Imperfecto: indumentaria'),
    'brillaba': ('brillar', 'was shining', 'Imperfecto: atmósfera visual'),
    'soplaba': ('soplar', 'was blowing', 'Imperfecto: clima de fondo'),
    'intentaba': ('intentar', 'was trying', 'Imperfecto: esfuerzo sostenido'),
    'delataba': ('delatar', 'betrayed / was giving away', 'Imperfecto: síntoma observable'),
    'gritaba': ('gritar', 'was shouting', 'Imperfecto: clamor continuo'),
    'cortaban': ('cortar', 'were cutting', 'Imperfecto: haces de luz constantes'),
    'humeaba': ('humear', 'was smoking', 'Imperfecto: rastro de humo continuo'),
    'dejaba': ('dejar', 'stopped / was leaving', 'Imperfecto: estado durativo'),
    'quería': ('querer', 'wanted / loved', 'Imperfecto: deseo durativo'),
    'pensaba': ('pensar', 'thought / was thinking', 'Imperfecto: pensamiento en curso')
}

SCENE_IMAGES = {
    (1, 1): ('/scenes/ch01_mansion_cinematic.jpg', '/scenes/ch01_mansion_concept.jpg', '/scenes/ch01_mansion_anime.jpg'),
    (1, 2): ('/scenes/ch01_sc02_driveway.jpg', '/scenes/ch01_sc02_driveway.jpg', '/scenes/ch01_sc02_driveway.jpg'),
    (1, 3): ('/scenes/ch01_sc03_bedroom.jpg', '/scenes/ch01_sc03_bedroom.jpg', '/scenes/ch01_sc03_bedroom.jpg'),
    (2, 1): ('/scenes/ch02_sc01_foyer.jpg', '/scenes/ch02_sc01_foyer.jpg', '/scenes/ch02_sc01_foyer.jpg'),
    (2, 2): ('/scenes/ch02_sc02_nickfoyer.jpg', '/scenes/ch02_sc02_nickfoyer.jpg', '/scenes/ch02_sc02_nickfoyer.jpg'),
    (2, 3): ('/scenes/ch02_sc03_living.jpg', '/scenes/ch02_sc03_living.jpg', '/scenes/ch02_sc03_living.jpg'),
    (3, 1): ('/scenes/ch03_sc01_stairs.jpg', '/scenes/ch03_sc01_stairs.jpg', '/scenes/ch03_sc01_stairs.jpg'),
    (3, 2): ('/scenes/ch03_sc02_clash.jpg', '/scenes/ch03_sc02_clash.jpg', '/scenes/ch03_sc02_clash.jpg'),
    (3, 3): ('/scenes/ch03_sc03_gallery.jpg', '/scenes/ch03_sc03_gallery.jpg', '/scenes/ch03_sc03_gallery.jpg'),
    (4, 1): ('/scenes/ch04_sc01_kitchen.jpg', '/scenes/ch04_sc01_kitchen.jpg', '/scenes/ch04_sc01_kitchen.jpg'),
    (4, 2): ('/scenes/ch04_sc02_coffee.jpg', '/scenes/ch04_sc02_coffee.jpg', '/scenes/ch04_sc02_coffee.jpg'),
    (4, 3): ('/scenes/ch04_sc03_patio.jpg', '/scenes/ch04_sc03_patio.jpg', '/scenes/ch04_sc03_patio.jpg'),
    (5, 1): ('/scenes/ch05_sc01_garage.jpg', '/scenes/ch05_sc01_garage.jpg', '/scenes/ch05_sc01_garage.jpg'),
    (5, 2): ('/scenes/ch05_sc02_mustang.jpg', '/scenes/ch05_sc02_mustang.jpg', '/scenes/ch05_sc02_mustang.jpg'),
    (5, 3): ('/scenes/ch05_sc03_race.jpg', '/scenes/ch05_sc03_race.jpg', '/scenes/ch05_sc03_race.jpg')
}

CHAPTER_SCENES_META = {
    1: [
        ("La Llegada a la Mansión Leister", "Arrival at the Leister Estate", "Malibu, California · Mansión Exterior"),
        ("El Camino de Entrada y Fachada", "The Grand Driveway & Facade", "Mansión Leister · Camino Principal"),
        ("La Habitación de Noah", "Noah's Bedroom Suite", "Mansión Leister · Dormitorio con Vistas")
    ],
    2: [
        ("El Gran Vestíbulo y Thor", "The Grand Foyer & Thor", "Mansión Leister · Vestíbulo Principal"),
        ("El Primer Choque con Nick", "First Confrontation with Nick", "Vestíbulo · Entrada Secundaria"),
        ("El Salón de la Mansión", "The Grand Leister Living Room", "Mansión Leister · Salón y Terraza")
    ],
    3: [
        ("Furia en las Escaleras", "Fury on the Grand Staircase", "Segunda Planta · Escalera de Caracol"),
        ("El Enfrentamiento en el Rellano", "Tension on the Landing", "Rellano Superior · Zona de Habitaciones"),
        ("La Galería de Recuerdos", "The Gallery & Ocean Balcony", "Mansión Leister · Galería del Pacífico")
    ],
    4: [
        ("La Cocina Moderna de Mármol", "The Modern Marble Kitchen", "Mansión Leister · Cocina de Isla Negra"),
        ("Tensión sobre el Café", "Coffee & Crossed Glances", "Cocina y Barra de Desayuno"),
        ("El Patio Trasero y Vistas al Mar", "The Infinity Patio & Sea Breezes", "Mansión Leister · Patio Trasero")
    ],
    5: [
        ("El Garaje Subterráneo", "The Underground Leister Garage", "Sótano de Colección · Iluminación LED"),
        ("El Ford Mustang Clásico", "The 1969 Classic Mustang", "Puesto de Mando y Llaves"),
        ("La Carrera Clandestina", "The Coastal Night Race", "Pacific Coast Highway · Curvas de Medianoche")
    ]
}

def extract_chapter_sentences(doc, s, e, pov):
    text = ''
    for p in range(s-1, min(e, len(doc))):
        text += doc[p].get_text() + '\n\n'
    text = re.sub(r'(\w+)-\s*\n\s*(\w+)', r'\1\2', text)
    lines = [l.strip() for l in text.split('\n') if l.strip() and not re.match(r'^\d+$', l.strip())]
    combined = ' '.join(lines)
    combined = re.sub(r'^(?:\d+\s+)?' + pov + r'\s*', '', combined, flags=re.I).strip()
    sents = [s.strip() for s in re.split(r'(?<=[.!?])\s+(?=[A-Z¿¡—\"“«])', combined) if s.strip()]
    return sents

def tokenize_sentence(sentence_text):
    words = sentence_text.split()
    tokens = []
    for w in words:
        clean = re.sub(r'[¿¡!?,.:;()—"\'«»“”]', '', w.lower())
        tense = None
        lemma = clean
        gloss = None
        note = None
        
        if clean in PRETERITE_LEMMAS:
            tense = 'preterite'
            lemma, gloss, note = PRETERITE_LEMMAS[clean]
        elif clean in IMPERFECT_LEMMAS:
            tense = 'imperfect'
            lemma, gloss, note = IMPERFECT_LEMMAS[clean]
        else:
            gloss = clean
            
        tokens.append({
            'text': w,
            'clean': clean,
            'lemma': lemma,
            'tense': tense,
            'gloss': gloss,
            'note': note
        })
    return tokens

def align_scene_sentences(es_sents, en_sents):
    n_es = len(es_sents)
    n_en = len(en_sents)
    aligned = []
    
    if n_en == 0:
        return [""] * n_es
        
    for i in range(n_es):
        # Map proportionally into the English sentence range
        en_idx = min(round(i * (n_en - 1) / max(1, n_es - 1)), n_en - 1)
        aligned.append(en_sents[en_idx])
    return aligned

def process_novel():
    doc_es = pymupdf.open("Culpa mía (Mercedes Ron).pdf")
    doc_en = pymupdf.open("My_Fault_Culpable_-_Mercedes_Ron.pdf")
    
    ranges = [
        (1, 'NOAH', 3, 12, 10, 21),
        (2, 'NICK', 13, 19, 22, 27),
        (3, 'NOAH', 20, 32, 28, 36),
        (4, 'NICK', 33, 39, 37, 41),
        (5, 'NOAH', 40, 59, 42, 54)
    ]
    
    chapters_data = []
    
    for ch_num, pov, es_s, es_e, en_s, en_e in ranges:
        es_sents = extract_chapter_sentences(doc_es, es_s, es_e, pov)
        en_sents = extract_chapter_sentences(doc_en, en_s, en_e, pov)
        
        total_es = len(es_sents)
        total_en = len(en_sents)
        
        # Split into 3 micro-scenes per chapter
        scenes = []
        for s_idx in range(3):
            # Calculate slice bounds for Spanish and English
            es_start = round(s_idx * total_es / 3)
            es_end = round((s_idx + 1) * total_es / 3) if s_idx < 2 else total_es
            
            en_start = round(s_idx * total_en / 3)
            en_end = round((s_idx + 1) * total_en / 3) if s_idx < 2 else total_en
            
            scene_es_sents = es_sents[es_start:es_end]
            scene_en_sents = en_sents[en_start:en_end]
            
            aligned_en = align_scene_sentences(scene_es_sents, scene_en_sents)
            
            # Group into paragraphs of ~4-5 sentences each for natural reading rhythm
            paragraphs = []
            para_size = 5
            total_scene_sents = len(scene_es_sents)
            
            for p_idx in range(0, total_scene_sents, para_size):
                p_slice_es = scene_es_sents[p_idx:p_idx + para_size]
                p_slice_en = aligned_en[p_idx:p_idx + para_size]
                
                sentence_items = []
                for s_i, sent_text in enumerate(p_slice_es):
                    sentence_items.append({
                        'id': f'ch{ch_num:02d}_sc{s_idx+1}_p{(p_idx//para_size)+1}_s{s_i+1}',
                        'spanish': sent_text,
                        'english': p_slice_en[s_i],
                        'tokens': tokenize_sentence(sent_text)
                    })
                    
                paragraphs.append({
                    'id': f'ch{ch_num:02d}_sc{s_idx+1}_p{(p_idx//para_size)+1}',
                    'spanish': ' '.join(p_slice_es),
                    'english': ' '.join(p_slice_en),
                    'sentences': sentence_items
                })
                
            img_c, img_co, img_a = SCENE_IMAGES.get((ch_num, s_idx + 1))
            sc_title_es, sc_title_en, sc_loc = CHAPTER_SCENES_META[ch_num][s_idx]
            
            scenes.append({
                'id': f'ch{ch_num:02d}_sc{s_idx+1}',
                'sceneIndex': s_idx + 1,
                'title': f'Escena {s_idx+1}: {sc_title_es}',
                'titleEn': f'Scene {s_idx+1}: {sc_title_en}',
                'location': sc_loc,
                'cinematicImg': img_c,
                'conceptImg': img_co,
                'animeImg': img_a,
                'paragraphs': paragraphs
            })
            
        chapters_data.append({
            'chapterNum': ch_num,
            'pov': pov,
            'title': f'Capítulo {ch_num}: {CHAPTER_SCENES_META[ch_num][0][0]}',
            'titleEn': f'Chapter {ch_num}: {CHAPTER_SCENES_META[ch_num][0][1]}',
            'location': CHAPTER_SCENES_META[ch_num][0][2],
            'scenes': scenes
        })
        
    js_content = "// novelChaptersData.js — Extracted & Aligned Chapters 1-5 from Culpa Mía (Mercedes Ron)\n"
    js_content += "// Built for HablaDirecto Graded Novel Scene Reader with Aligned Spanish & English\n\n"
    js_content += "export const NOVEL_CHAPTERS = " + json.dumps(chapters_data, ensure_ascii=False, indent=2) + ";\n"
    
    with open("src/data/novelChaptersData.js", "w", encoding="utf-8") as f:
        f.write(js_content)
        
    print(f"SUCCESS: Generated src/data/novelChaptersData.js with sentence-level alignment for all 5 chapters and 15 scenes!")

if __name__ == "__main__":
    process_novel()
