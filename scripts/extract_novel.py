import pymupdf
import re
import json
import sys

sys.stdout.reconfigure(encoding='utf-8')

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
    'recibí': ('recibir', 'I received', 'Pretérito: evento concreto')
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
    'humeaba': ('humear', 'was smoking', 'Imperfecto: rastro de humo continuo')
}

def clean_paragraphs(text):
    text = re.sub(r'(\w+)-\s*\n\s*(\w+)', r'\1\2', text)
    paras = [p.strip() for p in re.split(r'\n\s*\n+', text) if p.strip()]
    cleaned = []
    for p in paras:
        lines = [l.strip() for l in p.split('\n') if l.strip() and not re.match(r'^\d+$', l.strip())]
        combined = ' '.join(lines)
        if len(combined.split()) > 3:
            cleaned.append(combined)
    return cleaned

def tokenize_sentence(sentence_text):
    # Split text into tokens keeping punctuation attached or spaced
    words = sentence_text.split()
    tokens = []
    for w in words:
        clean = re.sub(r'[¿¡!?,.:;()—"\'«»]', '', w.lower())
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

def process_novel():
    doc_es = pymupdf.open("Culpa mía (Mercedes Ron).pdf")
    doc_en = pymupdf.open("My_Fault_Culpable_-_Mercedes_Ron.pdf")
    
    # Spanish pages for chapters 1 to 5 (from TOC: 3, 13, 20, 33, 40)
    es_ranges = [
        (1, 'NOAH', 3, 12, 'La Llegada a la Mansión Leister', 'Arrival at the Leister Estate', 'Malibu, California'),
        (2, 'NICK', 13, 19, 'El Primer Encuentro en el Vestíbulo', 'First Clash in the Grand Foyer', 'Mansión Leister · Vestíbulo'),
        (3, 'NOAH', 20, 32, 'Furia en las Escaleras', 'Fury on the Staircase', 'Mansión Leister · Segunda Planta'),
        (4, 'NICK', 33, 39, 'Tensión en la Cocina', 'Kitchen Standoff', 'Mansión Leister · Cocina y Salón'),
        (5, 'NOAH', 40, 59, 'La Invitación Peligrosa', 'The Dangerous Invite', 'Malibu · Exterior')
    ]
    
    # English pages for chapters 1 to 5 (from TOC: 10, 22, 28, 37, 42)
    en_ranges = [
        (1, 10, 21),
        (2, 22, 27),
        (3, 28, 36),
        (4, 37, 41),
        (5, 42, 54)
    ]
    
    chapters_data = []
    
    for idx, (ch_num, pov, es_start, es_end, title_es, title_en, loc) in enumerate(es_ranges):
        # Extract Spanish text
        es_text = ""
        for p in range(es_start - 1, min(es_end, len(doc_es))):
            es_text += doc_es[p].get_text() + "\n\n"
        es_paras = clean_paragraphs(es_text)
        
        # Remove perspective header if present
        if es_paras and es_paras[0].upper().startswith(pov):
            es_paras[0] = es_paras[0][len(pov):].strip()
            if not es_paras[0]:
                es_paras = es_paras[1:]
                
        # Extract English text
        en_start, en_end = en_ranges[idx][1], en_ranges[idx][2]
        en_text = ""
        for p in range(en_start - 1, min(en_end, len(doc_en))):
            en_text += doc_en[p].get_text() + "\n\n"
        en_paras = clean_paragraphs(en_text)
        if en_paras and (en_paras[0].upper().startswith(pov) or re.match(r'^\d+\s+' + pov, en_paras[0], re.IGNORECASE)):
            en_paras = en_paras[1:]
            
        # Build sentences and micro-scenes
        scenes = []
        # Group into 3 micro-scenes per chapter
        chunk_size = max(2, len(es_paras) // 3)
        for s_idx in range(3):
            start_p = s_idx * chunk_size
            end_p = (s_idx + 1) * chunk_size if s_idx < 2 else len(es_paras)
            scene_es_paras = es_paras[start_p:end_p]
            scene_en_paras = en_paras[start_p:end_p] if start_p < len(en_paras) else []
            
            if not scene_es_paras:
                continue
                
            paragraphs = []
            for p_idx, p_text in enumerate(scene_es_paras):
                en_match = scene_en_paras[p_idx] if p_idx < len(scene_en_paras) else (en_paras[min(start_p + p_idx, len(en_paras)-1)] if en_paras else "")
                sentences = [s.strip() for s in re.split(r'(?<=[.!?])\s+', p_text) if s.strip()]
                
                # Split english into sentences for matching
                en_sentences = [s.strip() for s in re.split(r'(?<=[.!?])\s+', en_match) if s.strip()] if en_match else []
                
                sentence_items = []
                for sent_idx, sent in enumerate(sentences):
                    en_trans = en_sentences[sent_idx] if sent_idx < len(en_sentences) else en_match
                    sentence_items.append({
                        'id': f'ch{ch_num:02d}_sc{s_idx+1}_p{p_idx+1}_s{sent_idx+1}',
                        'spanish': sent,
                        'english': en_trans,
                        'tokens': tokenize_sentence(sent)
                    })
                    
                paragraphs.append({
                    'id': f'ch{ch_num:02d}_sc{s_idx+1}_p{p_idx+1}',
                    'spanish': p_text,
                    'english': en_match,
                    'sentences': sentence_items
                })
                
            scenes.append({
                'id': f'ch{ch_num:02d}_sc{s_idx+1}',
                'sceneIndex': s_idx + 1,
                'title': f'Escena {s_idx+1}: {title_es}',
                'titleEn': f'Scene {s_idx+1}: {title_en}',
                'location': loc,
                'cinematicImg': '/scenes/ch01_mansion_cinematic.jpg',
                'conceptImg': '/scenes/ch01_mansion_concept.jpg',
                'animeImg': '/scenes/ch01_mansion_anime.jpg',
                'paragraphs': paragraphs
            })
            
        chapters_data.append({
            'chapterNum': ch_num,
            'pov': pov,
            'title': f'Capítulo {ch_num}: {title_es}',
            'titleEn': f'Chapter {ch_num}: {title_en}',
            'location': loc,
            'scenes': scenes
        })
        
    js_content = "// novelChaptersData.js — Extracted & Aligned Chapters 1-5 from Culpa Mía (Mercedes Ron)\n"
    js_content += "// Built for HablaDirecto Graded Novel Scene Reader with Aligned Spanish & English\n\n"
    js_content += "export const NOVEL_CHAPTERS = " + json.dumps(chapters_data, ensure_ascii=False, indent=2) + ";\n"
    
    with open("src/data/novelChaptersData.js", "w", encoding="utf-8") as f:
        f.write(js_content)
        
    print(f"Successfully generated src/data/novelChaptersData.js with {len(chapters_data)} chapters!")

if __name__ == "__main__":
    process_novel()
