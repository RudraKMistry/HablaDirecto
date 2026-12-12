import pymupdf
import re
import json
import os
import sys

sys.stdout.reconfigure(encoding='utf-8')

# High-frequency verb inflection dictionaries for YA past tenses
PRETERITE_LEMMAS = {
    'detuvo': ('detenerse', 'stopped / came to a halt', 'Pretérito: acción puntual'),
    'miré': ('mirar', 'I looked', 'Pretérito: acto concreto de mirar'),
    'miró': ('mirar', 'he/she looked', 'Pretérito: mirada súbita'),
    'dijo': ('decir', 'said', 'Pretérito: intervención de habla'),
    'dije': ('decir', 'I said', 'Pretérito: intervención de habla'),
    'abrí': ('abrir', 'I opened', 'Pretérito: acción voluntaria'),
    'abrió': ('abrir', 'he/she opened', 'Pretérito: acción física'),
    'bajé': ('bajar', 'I stepped down', 'Pretérito: desplazamiento'),
    'bajó': ('bajar', 'he/she descended', 'Pretérito: movimiento puntual'),
    'comprendí': ('comprender', 'I realized / understood', 'Pretérito: epifanía repentina'),
    'llegamos': ('llegar', 'we arrived', 'Pretérito: culminación del viaje'),
    'llegó': ('llegar', 'arrived', 'Pretérito: culminación del viaje'),
    'llegué': ('llegar', 'I arrived', 'Pretérito: culminación del viaje'),
    'entramos': ('entrar', 'we entered', 'Pretérito: cruzar el umbral'),
    'entró': ('entrar', 'entered', 'Pretérito: cruzar el umbral'),
    'entré': ('entrar', 'I entered', 'Pretérito: cruzar el umbral'),
    'clavó': ('clavar', 'locked / fixed intently', 'Pretérito: fijar la mirada'),
    'preguntó': ('preguntar', 'asked', 'Pretérito: habla'),
    'pregunté': ('preguntar', 'I asked', 'Pretérito: habla'),
    'acercó': ('acercarse', 'approached', 'Pretérito: invasión del espacio'),
    'acerqué': ('acercarse', 'I approached', 'Pretérito: invasión del espacio'),
    'sentí': ('sentir', 'I felt (sudden)', 'Pretérito: punzada repentina'),
    'sintió': ('sentir', 'felt', 'Pretérito: emoción repentina'),
    'aparté': ('apartar', 'I moved away / looked away', 'Pretérito: resistencia'),
    'apartó': ('apartar', 'moved away / looked away', 'Pretérito: resistencia'),
    'rugió': ('rugir', 'roared', 'Pretérito: estallido acústico'),
    'aceleró': ('acelerar', 'accelerated', 'Pretérito: velocidad'),
    'soltó': ('soltar', 'let out', 'Pretérito: estallido de emoción'),
    'tomó': ('tomar', 'took', 'Pretérito: contacto físico'),
    'tomé': ('tomar', 'I took', 'Pretérito: contacto físico'),
    'pude': ('poder', 'I was able / could', 'Pretérito: posibilidad en momento puntual'),
    'pudo': ('poder', 'could / was able', 'Pretérito: posibilidad en momento puntual'),
    'acabamos': ('acabar', 'we ended up', 'Pretérito: resultado'),
    'acabó': ('acabar', 'ended up', 'Pretérito: resultado'),
    'pasaron': ('pasar', 'passed', 'Pretérito: tiempo transcurrido'),
    'pasó': ('pasar', 'happened / passed', 'Pretérito: acontecimiento puntual'),
    'recibí': ('recibir', 'I received', 'Pretérito: evento concreto'),
    'escuché': ('escuchar', 'I heard', 'Pretérito: percepción acústica'),
    'escuchó': ('escuchar', 'heard', 'Pretérito: percepción acústica'),
    'respondió': ('responder', 'replied', 'Pretérito: respuesta verbal'),
    'respondí': ('responder', 'I replied', 'Pretérito: respuesta verbal'),
    'cerró': ('cerrar', 'closed', 'Pretérito: acción puntual'),
    'cerré': ('cerrar', 'I closed', 'Pretérito: acción puntual'),
    'puso': ('poner', 'put / placed', 'Pretérito: acción puntual'),
    'puse': ('poner', 'I put / placed', 'Pretérito: acción puntual'),
    'vio': ('ver', 'saw', 'Pretérito: percepción visual'),
    'vi': ('ver', 'I saw', 'Pretérito: percepción visual'),
    'salió': ('salir', 'left / walked out', 'Pretérito: salida puntual'),
    'salí': ('salir', 'I left / walked out', 'Pretérito: salida puntual'),
    'dio': ('dar', 'gave', 'Pretérito: entrega puntual'),
    'di': ('dar', 'I gave', 'Pretérito: entrega puntual'),
    'quedó': ('quedarse', 'stayed / remained', 'Pretérito: estado resultante'),
    'quedé': ('quedarse', 'I stayed', 'Pretérito: estado resultante'),
    'dejó': ('dejar', 'left / dropped', 'Pretérito: acción puntual'),
    'dejé': ('dejar', 'I left / dropped', 'Pretérito: acción puntual'),
    'empezó': ('empezar', 'started / began', 'Pretérito: inicio de acción'),
    'empecé': ('empezar', 'I started / began', 'Pretérito: inicio de acción')
}

IMPERFECT_LEMMAS = {
    'era': ('ser', 'was', 'Imperfecto: cualidad descriptiva permanente'),
    'eras': ('ser', 'you were', 'Imperfecto: cualidad descriptiva'),
    'éramos': ('ser', 'we were', 'Imperfecto: cualidad descriptiva'),
    'eran': ('ser', 'were', 'Imperfecto: cualidad continua'),
    'estaba': ('estar', 'was', 'Imperfecto: estado transitorio continuo'),
    'estabas': ('estar', 'you were', 'Imperfecto: estado continuo'),
    'estábamos': ('estar', 'we were', 'Imperfecto: estado continuo'),
    'estaban': ('estar', 'were', 'Imperfecto: estado en el fondo'),
    'subía': ('subir', 'was rolling up / was climbing', 'Imperfecto: acción repetitiva en progreso'),
    'bajaba': ('bajar', 'was rolling down / was descending', 'Imperfecto: acción continuada'),
    'podía': ('poder', 'could / was able', 'Imperfecto: estado continuo de capacidad'),
    'podías': ('poder', 'you could / were able', 'Imperfecto: estado continuo de capacidad'),
    'podíamos': ('poder', 'we could', 'Imperfecto: capacidad continua'),
    'podían': ('poder', 'they could', 'Imperfecto: capacidad continua'),
    'tenía': ('tener', 'had', 'Imperfecto: posesión o estado mantenido'),
    'tenías': ('tener', 'you had', 'Imperfecto: posesión o estado mantenido'),
    'teníamos': ('tener', 'we had', 'Imperfecto: posesión o estado mantenido'),
    'tenían': ('tener', 'they had', 'Imperfecto: posesión o estado mantenido'),
    'hacía': ('hacer', 'made / was making', 'Imperfecto: influencia prolongada'),
    'conseguía': ('conseguir', 'managed / was achieving', 'Imperfecto: proceso en curso'),
    'parecía': ('parecer', 'seemed', 'Imperfecto: impresión continua'),
    'parecían': ('parecer', 'seemed', 'Imperfecto: impresión continua'),
    'llevaba': ('llevar', 'was wearing', 'Imperfecto: indumentaria'),
    'llevaban': ('llevar', 'were wearing', 'Imperfecto: indumentaria'),
    'brillaba': ('brillar', 'was shining', 'Imperfecto: atmósfera visual'),
    'soplaba': ('soplar', 'was blowing', 'Imperfecto: clima de fondo'),
    'intentaba': ('intentar', 'was trying', 'Imperfecto: esfuerzo sostenido'),
    'delataba': ('delatar', 'betrayed / was giving away', 'Imperfecto: síntoma observable'),
    'gritaba': ('gritar', 'was shouting', 'Imperfecto: clamor continuo'),
    'cortaban': ('cortar', 'were cutting', 'Imperfecto: haces de luz constantes'),
    'humeaba': ('humear', 'was smoking', 'Imperfecto: rastro de humo continuo'),
    'dejaba': ('dejar', 'stopped / was leaving', 'Imperfecto: estado durativo'),
    'quería': ('querer', 'wanted / loved', 'Imperfecto: deseo durativo'),
    'querías': ('querer', 'you wanted', 'Imperfecto: deseo durativo'),
    'queríamos': ('querer', 'we wanted', 'Imperfecto: deseo durativo'),
    'querían': ('querer', 'they wanted', 'Imperfecto: deseo durativo'),
    'pensaba': ('pensar', 'thought / was thinking', 'Imperfecto: pensamiento en curso'),
    'pensabas': ('pensar', 'you thought', 'Imperfecto: pensamiento en curso'),
    'pensaban': ('pensar', 'they thought', 'Imperfecto: pensamiento en curso'),
    'sabía': ('saber', 'knew', 'Imperfecto: conocimiento previo'),
    'sabías': ('saber', 'you knew', 'Imperfecto: conocimiento'),
    'sabíamos': ('saber', 'we knew', 'Imperfecto: conocimiento'),
    'sabían': ('saber', 'they knew', 'Imperfecto: conocimiento'),
    'sentía': ('sentir', 'felt / was feeling', 'Imperfecto: emoción continua'),
    'sentían': ('sentir', 'they felt', 'Imperfecto: emoción continua'),
    'veía': ('ver', 'saw / could see', 'Imperfecto: visión prolongada'),
    'veías': ('ver', 'you saw', 'Imperfecto: visión prolongada'),
    'veían': ('ver', 'they saw', 'Imperfecto: visión prolongada'),
    'iba': ('ir', 'was going', 'Imperfecto: acción de ir continua'),
    'ibas': ('ir', 'you were going', 'Imperfecto: acción de ir continua'),
    'íbamos': ('ir', 'we were going', 'Imperfecto: acción de ir continua'),
    'iban': ('ir', 'they were going', 'Imperfecto: acción de ir continua')
}

def clean_chapter_text(doc, start_page, end_page, pov):
    raw = ""
    for p in range(start_page - 1, min(end_page, len(doc))):
        raw += doc[p].get_text() + "\n\n"
    # Join hyphenated line breaks
    raw = re.sub(r'(\w+)-\s*\n\s*(\w+)', r'\1\2', raw)
    # Remove standalone page numbers
    lines = [l.strip() for l in raw.split('\n') if l.strip() and not re.match(r'^\d+$', l.strip())]
    combined = ' '.join(lines)
    # Remove chapter headers at the start
    combined = re.sub(r'^(?:\d+\s+)?(?:NOAH|NICK|PRÓLOGO|EPÍLOGO|PROLOGUE|EPILOGUE)\s*', '', combined, flags=re.I).strip()
    return combined

def split_sentences(text):
    sents = [s.strip() for s in re.split(r'(?<=[.!?])\s+(?=[A-Z¿¡—\"“«])', text) if s.strip()]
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
            
        token = {
            'text': w,
            'clean': clean,
            'lemma': lemma,
            'tense': tense,
            'gloss': gloss,
            'note': note
        }
        tokens.append(token)
    return tokens

def align_sentences(es_sents, en_sents):
    n_es = len(es_sents)
    n_en = len(en_sents)
    if n_en == 0:
        return [""] * n_es
    aligned = []
    for i in range(n_es):
        en_idx = min(round(i * (n_en - 1) / max(1, n_es - 1)), n_en - 1)
        aligned.append(en_sents[en_idx])
    return aligned

def process_all_chapters():
    doc_es = pymupdf.open("Culpa_mia_Spanish_Edition_-_Mercedes_Roon.pdf")
    doc_en = pymupdf.open("My_Fault_Culpable_-_Mercedes_Ron.pdf")

    with open("src/data/novelSceneAudit.json", "r", encoding="utf-8") as f:
        audit = json.load(f)

    audit_scenes = audit.get("scenes", [])
    ch_audit_map = {}
    for s in audit_scenes:
        for c in s.get("chapters", []):
            ch_audit_map.setdefault(str(c), []).append(s)

    toc_es = doc_es.get_toc()
    toc_en = doc_en.get_toc()

    es_sections = []
    for i, entry in enumerate(toc_es):
        lvl, title, page = entry
        next_page = toc_es[i+1][2] if i + 1 < len(toc_es) else len(doc_es)
        if title in ['Culpa mía', 'Dedicatoria', 'Agradecimientos', 'Sobre la autora']:
            continue
        es_sections.append((title, page, next_page))

    en_sections = []
    for i, entry in enumerate(toc_en):
        lvl, title, page = entry
        next_page = toc_en[i+1][2] if i + 1 < len(toc_en) else len(doc_en)
        if title in ['Title Page', 'Copyright', 'Contents', 'Dedication', 'Acknowledgments', 'About the Author', 'Back Cover']:
            continue
        en_sections.append((title, page, next_page))

    print(f"Total sections to process: {len(es_sections)}")

    # Existing available image files in /public/scenes/
    available_imgs = set(os.listdir("public/scenes"))

    all_chapters_data = []

    for idx in range(len(es_sections)):
        es_title, es_sp, es_ep = es_sections[idx]
        en_title, en_sp, en_ep = en_sections[idx]

        # Determine chapterNum, POV and titles
        if "Prólog" in es_title or "Prologue" in en_title:
            ch_num = 0
            pov = "NICK"
            ch_key = "Prólogo"
            chap_title_es = "Prólogo"
            chap_title_en = "Prologue"
            location_default = "Mansión Leister / Recuerdo · Pasado"
        elif "Epílog" in es_title or "Epilogue" in en_title:
            ch_num = 50
            pov = "NICK"
            ch_key = "Epílogo"
            chap_title_es = "Epílogo: Nick"
            chap_title_en = "Epilogue: Nick"
            location_default = "Ático de Nick · Los Ángeles"
        else:
            m = re.match(r'(\d+)\.\s*(.*)', es_title)
            ch_num = int(m.group(1)) if m else idx
            pov = "NICK" if "Nick" in es_title else "NOAH"
            ch_key = str(ch_num)
            chap_title_es = f"Capítulo {ch_num}"
            chap_title_en = f"Chapter {ch_num}"
            location_default = "Mansión Leister · Malibu, California"

        # Audit scenes for this chapter
        ch_scenes = ch_audit_map.get(ch_key, [])
        if not ch_scenes:
            # Fallback for unicode variations
            for k, v in ch_audit_map.items():
                if k.lower() == ch_key.lower():
                    ch_scenes = v
                    break

        # Extract Spanish & English sentences
        es_text = clean_chapter_text(doc_es, es_sp, es_ep, pov)
        en_text = clean_chapter_text(doc_en, en_sp, en_ep, pov)

        es_sents = split_sentences(es_text)
        en_sents = split_sentences(en_text)

        total_es = len(es_sents)
        if total_es == 0:
            es_sents = ["No hay texto disponible para este capítulo."]
            en_sents = ["No text available for this chapter."]
            total_es = 1

        # Determine number of scenes (between 1 and 3)
        num_scenes = max(1, min(3, len(ch_scenes) if ch_scenes else (3 if total_es >= 15 else 1)))

        scenes_data = []

        for s_idx in range(num_scenes):
            es_start = round(s_idx * total_es / num_scenes)
            es_end = round((s_idx + 1) * total_es / num_scenes) if s_idx < num_scenes - 1 else total_es

            en_total = len(en_sents)
            en_start = round(s_idx * en_total / num_scenes)
            en_end = round((s_idx + 1) * en_total / num_scenes) if s_idx < num_scenes - 1 else en_total

            scene_es_sents = es_sents[es_start:es_end]
            scene_en_sents = en_sents[en_start:en_end]

            if not scene_es_sents:
                scene_es_sents = es_sents[es_start:min(es_start+1, total_es)]

            aligned_en = align_sentences(scene_es_sents, scene_en_sents)

            # Metadata from audit or defaults
            audit_sc = ch_scenes[s_idx] if s_idx < len(ch_scenes) else (ch_scenes[0] if ch_scenes else None)
            if audit_sc:
                sc_name = audit_sc.get('name', f"Escena {s_idx+1}")
                sc_loc = audit_sc.get('description', location_default).split(';')[0][:60]
                img_path = audit_sc.get('assetPath') or ('/scenes/bg_03_mansion_gates_day.jpg' if pov == 'NOAH' else '/scenes/bg_05_mansion_foyer_day.jpg')
                # Verify image exists or fallback
                img_filename = os.path.basename(img_path)
                if img_filename not in available_imgs:
                    # Fallback to an available scenic image
                    img_path = '/scenes/bg_03_mansion_gates_day.jpg' if pov == 'NOAH' else '/scenes/bg_05_mansion_foyer_day.jpg'
            else:
                sc_name = f"Escena {s_idx+1}"
                sc_loc = location_default
                img_path = '/scenes/bg_03_mansion_gates_day.jpg' if pov == 'NOAH' else '/scenes/bg_05_mansion_foyer_day.jpg'

            # Group sentences into paragraphs of 5 sentences each for natural reading rhythm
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
                        'english': p_slice_en[s_i] if s_i < len(p_slice_en) else '',
                        'tokens': tokenize_sentence(sent_text)
                    })

                paragraphs.append({
                    'id': f'ch{ch_num:02d}_sc{s_idx+1}_p{(p_idx//para_size)+1}',
                    'spanish': ' '.join(p_slice_es),
                    'english': ' '.join(p_slice_en),
                    'sentences': sentence_items
                })

            scenes_data.append({
                'id': f'ch{ch_num:02d}_sc{s_idx+1}',
                'sceneIndex': s_idx + 1,
                'title': f'Escena {s_idx+1}: {sc_name}',
                'titleEn': f'Scene {s_idx+1}: {sc_name}',
                'location': sc_loc,
                'cinematicImg': img_path,
                'conceptImg': img_path,
                'animeImg': img_path,
                'paragraphs': paragraphs
            })

        all_chapters_data.append({
            'chapterNum': ch_num,
            'pov': pov,
            'title': f'{chap_title_es}: {scenes_data[0]["title"].replace("Escena 1: ", "")}',
            'titleEn': f'{chap_title_en}: {scenes_data[0]["titleEn"].replace("Scene 1: ", "")}',
            'location': scenes_data[0]['location'],
            'scenes': scenes_data
        })

        print(f"Processed Ch {ch_num} ({pov}): {len(scenes_data)} scenes, {sum(len(s['paragraphs']) for s in scenes_data)} paragraphs.")

    # Write out to src/data/novelChaptersData.js
    js_content = "// novelChaptersData.js — Complete Novel Chapters from Culpa Mía (Mercedes Ron)\n"
    js_content += "// Full Official Published Edition: Prólogo + Chapters 1-49 + Epílogo (51 Narrative Sections)\n"
    js_content += "// Built for HablaDirecto Graded Novel Scene Reader with Aligned Spanish & English & Grammar Tokens\n\n"
    js_content += "export const NOVEL_CHAPTERS = " + json.dumps(all_chapters_data, ensure_ascii=False) + ";\n"

    with open("src/data/novelChaptersData.js", "w", encoding="utf-8") as f:
        f.write(js_content)

    file_size_mb = os.path.getsize("src/data/novelChaptersData.js") / (1024 * 1024)
    print(f"\nSUCCESS! Generated src/data/novelChaptersData.js with {len(all_chapters_data)} chapters. File size: {file_size_mb:.2f} MB")

if __name__ == '__main__':
    process_all_chapters()
