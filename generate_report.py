from docx import Document
from docx.shared import Inches, Pt, Cm, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml.ns import qn

doc = Document()

# Page margins
for section in doc.sections:
    section.top_margin = Cm(2.5)
    section.bottom_margin = Cm(2.5)
    section.left_margin = Cm(2.5)
    section.right_margin = Cm(2.5)

# ─── STYLES ───
style = doc.styles['Normal']
style.font.name = 'Calibri'
style.font.size = Pt(11)
style.paragraph_format.space_after = Pt(6)
style.paragraph_format.line_spacing = 1.15

# ─── TITLE ───
title = doc.add_paragraph()
title.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = title.add_run('APTYS — Akademik Proje Takip ve Yönetim Sistemi')
run.bold = True
run.font.size = Pt(16)
run.font.color.rgb = RGBColor(30, 58, 95)

subtitle = doc.add_paragraph()
subtitle.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = subtitle.add_run('Bitirme Projesi İlerleme Raporu')
run.font.size = Pt(13)
run.font.color.rgb = RGBColor(100, 116, 139)

# Meta info
meta = doc.add_paragraph()
meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
meta.paragraph_format.space_after = Pt(4)
run = meta.add_run('Kütahya Sağlık Bilimleri Üniversitesi')
run.font.size = Pt(11)
run.bold = True

meta2 = doc.add_paragraph()
meta2.alignment = WD_ALIGN_PARAGRAPH.CENTER
meta2.paragraph_format.space_after = Pt(20)
run = meta2.add_run('Tarih: 27 Şubat 2026')
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(100, 116, 139)

# ─── DIVIDER ───
doc.add_paragraph('─' * 70).runs[0].font.color.rgb = RGBColor(200, 200, 200)

# ═══════════════════════════════════════════════
# SECTION 1: GANTT CHART
# ═══════════════════════════════════════════════
h1 = doc.add_heading('1. Zaman Planı ve Mevcut Durum (Gantt Çizelgesi)', level=1)
for run in h1.runs:
    run.font.color.rgb = RGBColor(30, 58, 95)

p = doc.add_paragraph()
p.paragraph_format.space_after = Pt(12)
run = p.add_run('Aşağıdaki çizelge, geçen dönem hazırlanan zaman planını temel almaktadır. Projenin Mayıs ayı başında tamamen tamamlanması hedeflenmektedir; olası beklenmeyen durumlar için yaklaşık 2 haftalık tampon süre bırakılmıştır.')
run.font.size = Pt(10)
run.font.color.rgb = RGBColor(80, 80, 80)

# Gantt table
gantt_data = [
    # (Faz, Görev, Tarih, Durum, is_current)
    ('Planlama ve Analiz', 'Gereksinimlerin Analizi', '15 – 18 Ocak 2026', '✓ Tamamlandı', False),
    ('Planlama ve Analiz', 'Kullanıcı Senaryoları', '18 – 22 Ocak 2026', '✓ Tamamlandı', False),
    ('Planlama ve Analiz', 'Mimari Tasarım', '22 – 23 Ocak 2026', '✓ Tamamlandı', False),
    ('Planlama ve Analiz', 'Veritabanı Tasarımı', '24 – 25 Ocak 2026', '✓ Tamamlandı', False),
    ('Altyapı ve Ortam', 'Sürüm Kontrol Sistemi', '1 – 3 Şubat 2026', '✓ Tamamlandı', False),
    ('Altyapı ve Ortam', 'Geliştirme Ortamı', '2 – 5 Şubat 2026', '✓ Tamamlandı', False),
    ('Altyapı ve Ortam', 'EF Core Yapılandırması', '4 – 7 Şubat 2026', '✓ Tamamlandı', False),
    ('Altyapı ve Ortam', 'Güvenlik Altyapısı', '6 – 10 Şubat 2026', '✓ Tamamlandı', False),
    ('Modüler Geliştirme', 'Kullanıcı Yönetimi Modülü', '11 – 28 Şubat 2026', '● ŞU AN BURADAYIZ', True),
    ('Modüler Geliştirme', 'Proje Başvuru Modülü', '1 – 20 Mart 2026', '○ Planlandı', False),
    ('Modüler Geliştirme', 'İletme & Rapor Modülü', '21 Mart – 5 Nisan 2026', '○ Planlandı', False),
    ('Modüler Geliştirme', 'Dosya Yönetimi Modülü', '1 – 15 Nisan 2026', '○ Planlandı', False),
    ('Modüler Geliştirme', 'Geri Bildirim Modülü', '10 – 25 Nisan 2026', '○ Planlandı', False),
    ('Modüler Geliştirme', 'Bildirim & E-posta Modülü', '20 – 30 Nisan 2026', '○ Planlandı', False),
    ('Test ve Entegrasyon', 'Fonksiyonel Testler', '1 – 5 Mayıs 2026', '○ Planlandı', False),
    ('Test ve Entegrasyon', 'Güvenlik Testleri', '3 – 8 Mayıs 2026', '○ Planlandı', False),
    ('Dağıtım', 'Sunucu Yapılandırması', '5 – 10 Mayıs 2026', '○ Planlandı', False),
    ('Dağıtım', 'Web Sunucu Konfigürasyonu', '11 – 15 Mayıs 2026', '○ Planlandı', False),
    ('Dağıtım', 'Canlı Ortama Aktarım', '16 – 20 Mayıs 2026', '○ Planlandı', False),
]

table = doc.add_table(rows=1, cols=4)
table.style = 'Table Grid'
table.alignment = WD_TABLE_ALIGNMENT.CENTER

# Header row
header_cells = table.rows[0].cells
headers = ['Faz', 'Görev', 'Tarih Aralığı', 'Durum']
for i, text in enumerate(headers):
    p = header_cells[i].paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(text)
    run.bold = True
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(255, 255, 255)
    # Header background
    shading = header_cells[i]._element.get_or_add_tcPr()
    shading_elm = shading.makeelement(qn('w:shd'), {
        qn('w:fill'): '1E3A5F',
        qn('w:val'): 'clear'
    })
    shading.append(shading_elm)

# Data rows
phase_colors = {
    'Planlama ve Analiz': '3B82F6',
    'Altyapı ve Ortam': 'F97316',
    'Modüler Geliştirme': '22C55E',
    'Test ve Entegrasyon': 'EF4444',
    'Dağıtım': '8B5CF6',
}

prev_phase = ''
for faz, gorev, tarih, durum, is_current in gantt_data:
    row = table.add_row()
    cells = row.cells

    # Faz column - merge same phases visually
    display_faz = faz if faz != prev_phase else ''
    prev_phase = faz

    p0 = cells[0].paragraphs[0]
    run0 = p0.add_run(display_faz)
    run0.font.size = Pt(8)
    run0.bold = bool(display_faz)
    run0.font.color.rgb = RGBColor(80, 80, 80)

    p1 = cells[1].paragraphs[0]
    run1 = p1.add_run(gorev)
    run1.font.size = Pt(9)
    if is_current:
        run1.bold = True

    p2 = cells[2].paragraphs[0]
    run2 = p2.add_run(tarih)
    run2.font.size = Pt(9)

    p3 = cells[3].paragraphs[0]
    p3.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run3 = p3.add_run(durum)
    run3.font.size = Pt(8)
    run3.bold = is_current

    if is_current:
        run3.font.color.rgb = RGBColor(154, 52, 18)  # orange-dark
        # Highlight the row
        for cell in cells:
            shading = cell._element.get_or_add_tcPr()
            shading_elm = shading.makeelement(qn('w:shd'), {
                qn('w:fill'): 'FFF7ED',
                qn('w:val'): 'clear'
            })
            shading.append(shading_elm)
    elif '✓' in durum:
        run3.font.color.rgb = RGBColor(22, 101, 52)  # green-dark
    else:
        run3.font.color.rgb = RGBColor(148, 163, 184)  # gray
        for cell in cells:
            for run in cell.paragraphs[0].runs:
                run.font.color.rgb = RGBColor(160, 170, 180)

# Column widths
widths = [Cm(3.5), Cm(5.5), Cm(4.5), Cm(3.5)]
for row in table.rows:
    for i, width in enumerate(widths):
        row.cells[i].width = width

doc.add_paragraph()  # spacing

# ═══════════════════════════════════════════════
# SECTION 2: PROGRESS SUMMARY
# ═══════════════════════════════════════════════
h2 = doc.add_heading('2. Şimdiye Kadar Yapılan Çalışmalar', level=1)
for run in h2.runs:
    run.font.color.rgb = RGBColor(30, 58, 95)

# 2.1 Planning
h3 = doc.add_heading('2.1. Planlama ve Analiz Fazı (Ocak 2026)', level=2)
for run in h3.runs:
    run.font.color.rgb = RGBColor(44, 82, 130)

doc.add_paragraph(
    'Projenin ilk aşamasında, sistemin gereksinim analizi yapılmış ve kullanıcı senaryoları belirlenmiştir. '
    'Üç temel kullanıcı rolü tanımlanmıştır: Öğrenci, Danışman ve Yönetici. Her rolün sistem içindeki '
    'yetkileri ve erişebileceği ekranlar ayrıntılı olarak planlanmıştır.'
)
doc.add_paragraph(
    'Sistem mimarisi olarak Clean Architecture (Temiz Mimari) yaklaşımı benimsenmiştir. Bu yaklaşımda '
    'proje üç bağımsız katmana ayrılmıştır: iş kurallarını tanımlayan Core katmanı, veritabanı ve '
    'teknik servisleri barındıran Infrastructure katmanı ve dış dünyayla iletişim kuran API katmanı. '
    'Bu yapı sayesinde sistemin her parçası birbirinden bağımsız olarak geliştirilebilir ve test edilebilir.'
)
doc.add_paragraph(
    'Veritabanı olarak PostgreSQL tercih edilmiş ve ilişkisel veri modeli tasarlanmıştır.'
)

# 2.2 Infrastructure
h3 = doc.add_heading('2.2. Altyapı ve Ortam Fazı (Şubat 2026 — 1. Hafta)', level=2)
for run in h3.runs:
    run.font.color.rgb = RGBColor(44, 82, 130)

doc.add_paragraph(
    'Bu aşamada projenin teknik altyapısı kurulmuştur:'
)

items_infra = [
    'Git sürüm kontrol sistemi kurularak kod takibi başlatılmıştır.',
    'Backend tarafında .NET 10, frontend tarafında React + TypeScript + Vite geliştirme ortamı hazırlanmıştır.',
    'Entity Framework Core ile PostgreSQL veritabanı bağlantısı yapılandırılmıştır. Code-First yaklaşımı kullanılarak veritabanı tabloları kod üzerinden otomatik oluşturulmuştur.',
    'JWT (JSON Web Token) tabanlı kimlik doğrulama altyapısı ASP.NET Identity ile birlikte kurulmuştur.',
]
for item in items_infra:
    p = doc.add_paragraph(style='List Bullet')
    run = p.add_run(item)
    run.font.size = Pt(10)

# 2.3 User Management
h3 = doc.add_heading('2.3. Kullanıcı Yönetimi Modülü (Şubat 2026 — 2.-4. Hafta)', level=2)
for run in h3.runs:
    run.font.color.rgb = RGBColor(44, 82, 130)

doc.add_paragraph(
    'Şu anda aktif olarak üzerinde çalışılan ve tamamlanma aşamasında olan bu modülde, '
    'sistemin kimlik doğrulama ve kullanıcı yönetimi işlevleri hem backend hem frontend tarafında gerçekleştirilmiştir.'
)

p_sub = doc.add_paragraph()
run = p_sub.add_run('Backend (API) Tarafı:')
run.bold = True
run.font.size = Pt(10)

items_backend = [
    'Kullanıcı kayıt endpoint\'i (POST /api/auth/register): Yeni kullanıcılar sisteme kaydedilir ve otomatik olarak "Öğrenci" rolü atanır.',
    'Kullanıcı giriş endpoint\'i (POST /api/auth/login): Email ve şifre doğrulanır, başarılı girişte kullanıcı bilgilerini içeren JWT token üretilir.',
    'Üç temel rol (Student, Advisor, Admin) uygulama başlangıcında otomatik olarak veritabanına eklenmektedir (Seed Data).',
    'Token doğrulama middleware\'i ile korumalı endpoint\'lere sadece yetkili kullanıcılar erişebilmektedir.',
]
for item in items_backend:
    p = doc.add_paragraph(style='List Bullet')
    run = p.add_run(item)
    run.font.size = Pt(10)

p_sub2 = doc.add_paragraph()
run = p_sub2.add_run('Frontend (Arayüz) Tarafı:')
run.bold = True
run.font.size = Pt(10)

items_frontend = [
    'Giriş ve kayıt sayfaları tasarlanmış ve form doğrulama mekanizmaları eklenmiştir.',
    'AuthContext yapısı ile kullanıcı oturum bilgisi uygulama genelinde merkezi olarak yönetilmektedir.',
    'ProtectedRoute bileşeni ile giriş yapmamış kullanıcıların korumalı sayfalara erişimi engellenmektedir.',
    'Dashboard (ana panel) sayfasında kullanıcının ad-soyad, e-posta ve rol bilgileri gösterilmektedir.',
]
for item in items_frontend:
    p = doc.add_paragraph(style='List Bullet')
    run = p.add_run(item)
    run.font.size = Pt(10)

# ═══════════════════════════════════════════════
# SECTION 3: CURRENT STATUS
# ═══════════════════════════════════════════════
h2 = doc.add_heading('3. Mevcut Durum Özeti', level=1)
for run in h2.runs:
    run.font.color.rgb = RGBColor(30, 58, 95)

doc.add_paragraph(
    '27 Şubat 2026 itibarıyla projenin mevcut durumu aşağıdaki gibidir:'
)

status_table = doc.add_table(rows=4, cols=3)
status_table.style = 'Table Grid'
status_table.alignment = WD_TABLE_ALIGNMENT.CENTER

# Header
for i, text in enumerate(['Faz', 'Durum', 'Açıklama']):
    p = status_table.rows[0].cells[i].paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(text)
    run.bold = True
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(255, 255, 255)
    shading = status_table.rows[0].cells[i]._element.get_or_add_tcPr()
    shading_elm = shading.makeelement(qn('w:shd'), {qn('w:fill'): '1E3A5F', qn('w:val'): 'clear'})
    shading.append(shading_elm)

status_data = [
    ('Planlama ve Analiz', '✓ Tamamlandı', 'Gereksinimler, senaryolar, mimari ve veritabanı tasarımı tamamlanmıştır.'),
    ('Altyapı ve Ortam', '✓ Tamamlandı', 'Geliştirme ortamı, veritabanı bağlantısı ve güvenlik altyapısı kurulmuştur.'),
    ('Kullanıcı Yönetimi', '● Tamamlanıyor', 'Kayıt, giriş, rol atama ve frontend arayüzü çalışır durumdadır. Son kontroller yapılmaktadır.'),
]

for row_idx, (faz, durum, aciklama) in enumerate(status_data):
    row = status_table.rows[row_idx + 1]
    for i, text in enumerate([faz, durum, aciklama]):
        p = row.cells[i].paragraphs[0]
        run = p.add_run(text)
        run.font.size = Pt(9)
        if i == 1:
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            run.bold = True
            if '✓' in text:
                run.font.color.rgb = RGBColor(22, 101, 52)
            else:
                run.font.color.rgb = RGBColor(154, 52, 18)

# ═══════════════════════════════════════════════
# SECTION 4: TECHNOLOGIES
# ═══════════════════════════════════════════════
h2 = doc.add_heading('4. Kullanılan Teknolojiler', level=1)
for run in h2.runs:
    run.font.color.rgb = RGBColor(30, 58, 95)

tech_table = doc.add_table(rows=7, cols=2)
tech_table.style = 'Table Grid'
tech_table.alignment = WD_TABLE_ALIGNMENT.CENTER

for i, text in enumerate(['Teknoloji', 'Kullanım Alanı']):
    p = tech_table.rows[0].cells[i].paragraphs[0]
    run = p.add_run(text)
    run.bold = True
    run.font.size = Pt(9)
    run.font.color.rgb = RGBColor(255, 255, 255)
    shading = tech_table.rows[0].cells[i]._element.get_or_add_tcPr()
    shading_elm = shading.makeelement(qn('w:shd'), {qn('w:fill'): '1E3A5F', qn('w:val'): 'clear'})
    shading.append(shading_elm)

tech_data = [
    ('.NET 10 (ASP.NET Core)', 'Backend API framework'),
    ('PostgreSQL', 'İlişkisel veritabanı yönetim sistemi'),
    ('Entity Framework Core', 'ORM — Veritabanı yönetimi (Code-First)'),
    ('React 19 + TypeScript', 'Frontend arayüz kütüphanesi'),
    ('Vite', 'Frontend geliştirme sunucusu ve build aracı'),
    ('JWT (JSON Web Token)', 'Kimlik doğrulama ve yetkilendirme'),
]

for row_idx, (tech, usage) in enumerate(tech_data):
    row = tech_table.rows[row_idx + 1]
    p0 = row.cells[0].paragraphs[0]
    run0 = p0.add_run(tech)
    run0.font.size = Pt(9)
    run0.bold = True
    p1 = row.cells[1].paragraphs[0]
    run1 = p1.add_run(usage)
    run1.font.size = Pt(9)

# ═══════════════════════════════════════════════
# SECTION 5: NEXT STEPS
# ═══════════════════════════════════════════════
h2 = doc.add_heading('5. Sonraki Adımlar', level=1)
for run in h2.runs:
    run.font.color.rgb = RGBColor(30, 58, 95)

doc.add_paragraph(
    'Takvime göre bir sonraki adım Proje Başvuru Modülü\'dür (1-20 Mart). Bu modülde şu işlevler geliştirilecektir:'
)

items_next = [
    'Proje varlığının (entity) oluşturulması: başlık, açıklama, teknoloji alanları ve durum bilgisi.',
    'Öğrencilerin proje önerisi gönderebileceği başvuru formu.',
    'Danışmanların gelen önerileri görüntüleyip onaylayabildiği veya reddedebildiği yönetim paneli.',
    'Kullanıcı rolüne göre özelleştirilmiş dashboard ekranları (Öğrenci: "Projem", Danışman: "Bekleyen Başvurular").',
]
for item in items_next:
    p = doc.add_paragraph(style='List Bullet')
    run = p.add_run(item)
    run.font.size = Pt(10)

doc.add_paragraph(
    'Projenin Mayıs ayı başında (10 Mayıs) tamamlanması hedeflenmekte olup, '
    'olası beklenmeyen durumlar için yaklaşık 2 haftalık tampon süre planlanmıştır.'
)

# ─── FOOTER NOTE ───
doc.add_paragraph()
doc.add_paragraph('─' * 70).runs[0].font.color.rgb = RGBColor(200, 200, 200)
footer = doc.add_paragraph()
footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
run = footer.add_run('APTYS — Kütahya Sağlık Bilimleri Üniversitesi — Bitirme Projesi — 2026')
run.font.size = Pt(9)
run.font.color.rgb = RGBColor(148, 163, 184)

# Save
doc.save('/Users/bunyaminerdogan/Documents/calismaAlani/BitirmeProjesi/APTYS_Ilerleme_Raporu.docx')
print('✅ Word dosyası başarıyla oluşturuldu: APTYS_Ilerleme_Raporu.docx')
