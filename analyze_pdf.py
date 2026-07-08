import pdfplumber

def main():
    pdf_path = r"C:\Users\CS05180\Downloads\Correct Foramat of NOC.pdf"
    try:
        with pdfplumber.open(pdf_path) as pdf:
            page = pdf.pages[0]
            words = page.extract_words(extra_attrs=["fontname", "size"])
            
            # Group by y
            lines = {}
            for w in words:
                y = round(w['top'])
                # fuzzy match y
                found_y = next((key for key in lines.keys() if abs(key - y) <= 2), None)
                if found_y is None:
                    found_y = y
                    lines[found_y] = []
                lines[found_y].append(w)
            
            for y in sorted(lines.keys()):
                line_words = sorted(lines[y], key=lambda w: w['x0'])
                text = " ".join([w['text'] for w in line_words])
                x0 = line_words[0]['x0']
                font = line_words[0].get('fontname', '?')
                size = line_words[0].get('size', 0)
                print(f"Y:{y:3d} X:{x0:5.1f} Font:{font} Size:{size:.1f} | {text}")
                
    except Exception as e:
        print("Error:", e)

if __name__ == "__main__":
    main()
