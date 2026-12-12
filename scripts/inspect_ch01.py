import pymupdf

doc_es = pymupdf.open("Culpa mía (Mercedes Ron).pdf")
doc_en = pymupdf.open("My_Fault_Culpable_-_Mercedes_Ron.pdf")

print("--- SPANISH PAGE 3 ---")
print(doc_es[2].get_text()[:600])

print("\n--- SPANISH PAGE 4 ---")
print(doc_es[3].get_text()[:600])

print("\n--- ENGLISH PAGE 10 ---")
print(doc_en[9].get_text()[:600])
