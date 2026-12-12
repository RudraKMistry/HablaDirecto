import pymupdf
import re
import json

def inspect_pdf(pdf_path, name):
    print(f"\n=== Inspecting {name}: {pdf_path} ===")
    doc = pymupdf.open(pdf_path)
    print(f"Total pages: {len(doc)}")
    
    # Check outline / TOC
    toc = doc.get_toc()
    if toc:
        print(f"Found TOC entries: {len(toc)}")
        for item in toc[:15]:
            print("  ", item)
    else:
        print("No built-in TOC found. Scanning text for chapter patterns...")
        chapter_matches = []
        for i in range(min(50, len(doc))):
            page_text = doc[i].get_text()
            # Match patterns like "1", "Capítulo 1", "CHAPTER 1", etc.
            lines = [l.strip() for l in page_text.split('\n') if l.strip()]
            for l in lines[:5]:
                if re.match(r'^(Cap[ií]tulo|Chapter|\d+)\b', l, re.IGNORECASE):
                    chapter_matches.append((i+1, l))
        print("Early chapter headings detected:")
        for page_num, h in chapter_matches[:10]:
            print(f"  Page {page_num}: {h}")

if __name__ == "__main__":
    inspect_pdf("Culpa mía (Mercedes Ron).pdf", "Spanish Novel")
    inspect_pdf("My_Fault_Culpable_-_Mercedes_Ron.pdf", "English Novel")
