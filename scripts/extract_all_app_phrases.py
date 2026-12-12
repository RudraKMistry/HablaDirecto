import re
import os

def extract_phrases():
    phrases = set()

    # 1. Dialogue scenarios
    diag_path = os.path.join('src', 'data', 'dialogueScenariosData.js')
    if os.path.exists(diag_path):
        with open(diag_path, 'r', encoding='utf-8') as f:
            content = f.read()
        for m in re.finditer(r'audioText:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())
        for m in re.finditer(r'spanish:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())
        for m in re.finditer(r'idiom:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())
        for m in re.finditer(r'novelExample:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())

    # 2. Curriculum
    curr_path = os.path.join('src', 'data', 'curriculum.js')
    if os.path.exists(curr_path):
        with open(curr_path, 'r', encoding='utf-8') as f:
            content = f.read()
        for m in re.finditer(r'audioSentence:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())

    # 3. Scenes
    scenes_path = os.path.join('src', 'data', 'scenesData.js')
    if os.path.exists(scenes_path):
        with open(scenes_path, 'r', encoding='utf-8') as f:
            content = f.read()
        for m in re.finditer(r'spanish:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())

    # 4. Phonetics (Vowels, Diphthongs, Hiatus, Alphabet, Chameleon, Stress, Sinalefa, Genesis)
    phon_path = os.path.join('src', 'data', 'phoneticsData.js')
    if os.path.exists(phon_path):
        with open(phon_path, 'r', encoding='utf-8') as f:
            content = f.read()
        for m in re.finditer(r'word:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            w = m.group(1).strip()
            if not w.startswith('http'): phrases.add(w)
        for m in re.finditer(r'sample:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            for part in m.group(1).split('/'):
                for word in part.split(','):
                    cw = word.strip()
                    if cw and len(cw) < 30: phrases.add(cw)
        for m in re.finditer(r'examples:\s*\[([^\]]+)\]', content):
            for item in m.group(1).split(','):
                cw = re.sub(r'\(.*?\)', '', item.strip().strip('\'"`')).strip()
                if cw: phrases.add(cw)
        for m in re.finditer(r'(?:withoutTilde|withTilde):\s*\[([^\]]+)\]', content):
            for item in m.group(1).split(','):
                cw = item.strip().strip('\'"`')
                if cw: phrases.add(cw)
        for m in re.finditer(r'phrase:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())
        for m in re.finditer(r'sampleWord:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())
        for m in re.finditer(r'es:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            phrases.add(m.group(1).strip())

    # 4b. Alphabet soundboard names & sample combinations ("be. beso.")
    alphabet_pairs = [
        ('a', 'amor'), ('be', 'beso'), ('ce', 'casa'), ('de', 'duda'), ('e', 'escapar'),
        ('efe', 'fuerza'), ('ge', 'gato'), ('hache', 'hablar'), ('i', 'ira'), ('jota', 'jurar'),
        ('ka', 'kilo'), ('ele', 'luna'), ('eme', 'madre'), ('ene', 'noche'), ('eñe', 'sueño'),
        ('o', 'oscuro'), ('pe', 'piel'), ('cu', 'querer'), ('erre', 'pero'), ('ese', 'secreto'),
        ('te', 'tiempo'), ('u', 'universo'), ('uve', 'verdad'), ('uve doble', 'web'),
        ('equis', 'éxito'), ('i griega', 'ya'), ('zeta', 'zona')
    ]
    for name, sample in alphabet_pairs:
        phrases.add(name)
        phrases.add(sample)
        phrases.add(f"{name}. {sample}.")

    # 4c. Syllables & Syllabic words from SyllablesStage.jsx
    syl_words = ['helado', 'escapar', 'construcción', 'lágrimas', 'silencio', 'corazón']
    syl_parts = ['he', 'la', 'do', 'es', 'ca', 'par', 'cons', 'truc', 'ción', 'lá', 'gri', 'mas', 'si', 'len', 'cio', 'co', 'ra', 'zón']
    for sw in syl_words: phrases.add(sw)
    for sp in syl_parts: phrases.add(sp)

    # 5. Conjugation Matrix & Paradigms
    mat_path = os.path.join('src', 'data', 'conjugationMatrixData.js')
    if os.path.exists(mat_path):
        with open(mat_path, 'r', encoding='utf-8') as f:
            mat_content = f.read()
        # Infinitives
        for m in re.finditer(r'infinitive:\s*[\'"`]([^\'"`]+)[\'"`]', mat_content):
            phrases.add(m.group(1).strip())
        
        # Paradigms arrays
        pronouns = ['yo', 'tú', 'él / ella', 'nosotros', 'vosotros', 'ellos / ellas']
        verb_blocks = re.findall(r'\{\s*id:\s*[\'"`](\w+)[\'"`].*?paradigms:\s*\{(.*?)\}', mat_content, re.DOTALL)
        for vid, pblock in verb_blocks:
            for tense in ['presente', 'preterito', 'imperfecto', 'subjuntivo', 'futuro']:
                tm = re.search(rf'{tense}:\s*\[([^\]]+)\]', pblock)
                if tm:
                    forms = [x.strip().strip('\'"`') for x in tm.group(1).split(',')]
                    for p_idx, form in enumerate(forms):
                        if form:
                            phrases.add(form)
                            if p_idx < len(pronouns):
                                phrases.add(f"{pronouns[p_idx]} {form}")

    # 6. Branching choices in Dialogues
    if os.path.exists(diag_path):
        with open(diag_path, 'r', encoding='utf-8') as f:
            content = f.read()
        for m in re.finditer(r'text:\s*[\'"`]([^\'"`]+)[\'"`]', content):
            t = m.group(1).strip()
            if not t.startswith('http') and len(t) > 2:
                phrases.add(t)

    # 7. Core vowels, syllables, and sample phonetics words
    speech_svc_path = os.path.join('src', 'services', 'speechService.js')
    if os.path.exists(speech_svc_path):
        with open(speech_svc_path, 'r', encoding='utf-8') as f:
            svc_content = f.read()
        for m in re.finditer(r'\'([a-zñáéíóú\s]+)\':\s*\'/audio/', svc_content):
            phrases.add(m.group(1).strip())

    for v in ['A', 'E', 'I', 'O', 'U', 'a', 'e', 'i', 'o', 'u', 'ala', 'eco', 'isla', 'ojo', 'uva']:
        phrases.add(v)

    return sorted(list(phrases))

if __name__ == '__main__':
    phrases = extract_phrases()
    print(f'Total unique phrases extracted across the entire app: {len(phrases)}')
