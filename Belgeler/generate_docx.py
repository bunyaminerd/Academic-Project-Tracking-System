import re
from docx import Document
from docx.shared import Pt, Cm
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
import os

def create_docx(md_path, docx_path):
    doc = Document()
    
    # 1. Sayfa Yapısı: A4, Kenar boşlukları: Sol 3 cm, Sağ/Alt/Üst 2.5 cm
    section = doc.sections[0]
    section.page_width = Cm(21.0)
    section.page_height = Cm(29.7)
    section.left_margin = Cm(3.0)
    section.right_margin = Cm(2.5)
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    
    # Normal Stil Ayarları (Times New Roman, 12 pt, iki yana yasla, 1.5 satır aralığı)
    normal_style = doc.styles['Normal']
    normal_style.font.name = 'Times New Roman'
    normal_style.font.size = Pt(12)
    normal_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
    normal_style.paragraph_format.line_spacing = 1.5
    normal_style.paragraph_format.space_before = Pt(12)
    normal_style.paragraph_format.space_after = Pt(12)
    normal_style.paragraph_format.first_line_indent = Cm(0.75)
    
    # Başlık Stilleri Ayarları
    # Heading 1: Ortada, kalın, İlk Harfler Büyük
    h1_style = doc.styles['Heading 1']
    h1_style.font.name = 'Times New Roman'
    h1_style.font.size = Pt(12)
    h1_style.font.bold = True
    h1_style.font.color.rgb = None
    h1_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.CENTER
    h1_style.paragraph_format.space_before = Pt(12)
    h1_style.paragraph_format.space_after = Pt(12)
    h1_style.paragraph_format.first_line_indent = Cm(0)
    h1_style.paragraph_format.page_break_before = True

    # Heading 2: Sola yaslı, kalın
    h2_style = doc.styles['Heading 2']
    h2_style.font.name = 'Times New Roman'
    h2_style.font.size = Pt(12)
    h2_style.font.bold = True
    h2_style.font.color.rgb = None
    h2_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
    h2_style.paragraph_format.space_before = Pt(12)
    h2_style.paragraph_format.space_after = Pt(12)
    h2_style.paragraph_format.first_line_indent = Cm(0)

    # Heading 3: Girintili, kalın
    h3_style = doc.styles['Heading 3']
    h3_style.font.name = 'Times New Roman'
    h3_style.font.size = Pt(12)
    h3_style.font.bold = True
    h3_style.font.color.rgb = None
    h3_style.paragraph_format.alignment = WD_ALIGN_PARAGRAPH.LEFT
    h3_style.paragraph_format.space_before = Pt(12)
    h3_style.paragraph_format.space_after = Pt(12)
    h3_style.paragraph_format.first_line_indent = Cm(0.75)

    with open(md_path, 'r', encoding='utf-8') as f:
        content = f.read()

    lines = content.split('\n')
    is_first_h1 = True
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
            
        if line.startswith('### '):
            p = doc.add_paragraph(line[4:].strip(), style='Heading 3')
        elif line.startswith('## '):
            p = doc.add_paragraph(line[3:].strip(), style='Heading 2')
        elif line.startswith('# '):
            p = doc.add_paragraph(line[2:].strip(), style='Heading 1')
        elif line.startswith('> '):
            p = doc.add_paragraph(line[2:].strip(), style='Normal')
            p.paragraph_format.first_line_indent = Cm(0)
            p.runs[0].italic = True
        elif line.startswith('- '):
            p = doc.add_paragraph(line[2:].strip(), style='Normal')
            p.paragraph_format.first_line_indent = Cm(0.75)
            p.style.paragraph_format.left_indent = Cm(0.75)
        else:
            p = doc.add_paragraph(style='Normal')
            parts = re.split(r'(\*\*.*?\*\*)', line)
            for part in parts:
                if part.startswith('**') and part.endswith('**'):
                    run = p.add_run(part[2:-2])
                    run.bold = True
                else:
                    p.add_run(part)

    doc.save(docx_path)
    print(f"Başarıyla kaydedildi: {docx_path}")

if __name__ == '__main__':
    md_file = 'BitirmeTeziFinalRaporu.md'
    docx_file = 'BitirmeTeziFinalRaporu.docx'
    create_docx(md_file, docx_file)
