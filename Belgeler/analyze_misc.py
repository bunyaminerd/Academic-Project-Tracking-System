from pptx import Presentation

prs = Presentation('projeposteriornegi.pptx')
slide = prs.slides[0]

for idx, shape in enumerate(slide.shapes):
    print(f"Shape {idx}: {shape.name}, Type: {shape.shape_type}")
    if shape.shape_type == 14: # PLACEHOLDER
        print(f"  Placeholder: {shape.text[:50]}")
    if hasattr(shape, 'text') and not shape.has_text_frame:
        print(f"  Has text attr but no text_frame: {shape.text[:50]}")
