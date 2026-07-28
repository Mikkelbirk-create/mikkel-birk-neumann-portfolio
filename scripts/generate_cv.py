from pathlib import Path
import sys

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


PAGE_W, PAGE_H = A4
PAPER = HexColor("#FBFAF6")
INK = HexColor("#171816")
MUTED = HexColor("#5D625B")
LINE = HexColor("#D5D3CB")
LIME = HexColor("#D7FF48")
BLUE = HexColor("#DDEAF0")


def wrap_text(text: str, font: str, size: float, width: float) -> list[str]:
    words = text.split()
    lines: list[str] = []
    current = ""
    for word in words:
        candidate = f"{current} {word}".strip()
        if stringWidth(candidate, font, size) <= width:
            current = candidate
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def draw_text(
    pdf: canvas.Canvas,
    text: str,
    x: float,
    y: float,
    width: float,
    font: str = "Helvetica",
    size: float = 8.7,
    leading: float = 11.5,
    color=MUTED,
) -> float:
    pdf.setFont(font, size)
    pdf.setFillColor(color)
    for line in wrap_text(text, font, size, width):
        pdf.drawString(x, y, line)
        y -= leading
    return y


def section_label(pdf: canvas.Canvas, text: str, x: float, y: float, width: float) -> float:
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 7.8)
    pdf.drawString(x, y, text.upper())
    pdf.setStrokeColor(INK)
    pdf.setLineWidth(1.3)
    pdf.line(x, y - 6, x + width, y - 6)
    return y - 22


def bullet(pdf: canvas.Canvas, text: str, x: float, y: float, width: float) -> float:
    pdf.setFillColor(LIME)
    pdf.circle(x + 3, y + 2.5, 2.2, stroke=0, fill=1)
    return draw_text(pdf, text, x + 12, y + 6, width - 12, size=8.35, leading=10.7)


def role(
    pdf: canvas.Canvas,
    title: str,
    organisation: str,
    period: str,
    bullets: list[str],
    x: float,
    y: float,
    width: float,
) -> float:
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 10.1)
    pdf.drawString(x, y, title)
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica-Bold", 7.6)
    pdf.drawRightString(x + width, y, period.upper())
    y -= 13
    pdf.setFont("Helvetica", 8.1)
    pdf.drawString(x, y, organisation)
    y -= 15
    for item in bullets:
        y = bullet(pdf, item, x, y, width)
        y -= 3
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.55)
    pdf.line(x, y + 2, x + width, y + 2)
    return y - 12


def education(
    pdf: canvas.Canvas,
    title: str,
    organisation: str,
    period: str,
    x: float,
    y: float,
    width: float,
) -> float:
    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 8.0)
    pdf.drawString(x, y, title)
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica-Bold", 7.2)
    pdf.drawRightString(x + width, y, period)
    y -= 11
    pdf.setFont("Helvetica", 7.9)
    pdf.drawString(x, y, organisation)
    return y - 17


def generate(output: Path) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    pdf = canvas.Canvas(str(output), pagesize=A4, pageCompression=1)
    pdf.setTitle("Mikkel Birk Neumann - CV")
    pdf.setAuthor("Mikkel Birk Neumann")
    pdf.setSubject("Design & Innovation Engineer and certified electrician")

    pdf.setFillColor(PAPER)
    pdf.rect(0, 0, PAGE_W, PAGE_H, stroke=0, fill=1)

    margin = 40
    content_w = PAGE_W - 2 * margin

    pdf.setFillColor(INK)
    pdf.setFont("Helvetica-Bold", 7.6)
    pdf.drawString(margin, PAGE_H - 43, "CURRICULUM VITAE / 2026")

    pdf.setFont("Helvetica-Bold", 29)
    pdf.drawString(margin, PAGE_H - 84, "Mikkel Birk Neumann")
    pdf.setFont("Helvetica-Bold", 10.5)
    pdf.drawString(margin, PAGE_H - 105, "DESIGN & INNOVATION ENGINEER (MSc)  /  CERTIFIED ELECTRICIAN")

    contact_x = PAGE_W - margin
    pdf.setFont("Helvetica", 8.6)
    pdf.setFillColor(MUTED)
    pdf.drawRightString(contact_x, PAGE_H - 48, "+45 26 16 90 83")
    pdf.drawRightString(contact_x, PAGE_H - 62, "Mikkelbirkn1@gmail.com")
    pdf.drawRightString(contact_x, PAGE_H - 76, "Copenhagen, Denmark")

    pdf.setFillColor(LIME)
    pdf.rect(margin, PAGE_H - 121, content_w, 5, stroke=0, fill=1)

    y = PAGE_H - 148
    y = section_label(pdf, "Profile", margin, y, content_w)
    profile = (
        "Design & Innovation Engineer with a focus on complex technical systems and a practical "
        "background as a certified electrician. I combine systems thinking, stakeholder insight and "
        "engineering methods to frame complex problems, develop requirements and architectures, "
        "integrate technologies and carry solutions through prototyping, verification and validation. "
        "Experienced across product development, electrical installations, IoT hardware and "
        "multidisciplinary project work."
    )
    y = draw_text(pdf, profile, margin, y, content_w, size=9.1, leading=12.2, color=INK)

    column_top = y - 17
    left_x = margin
    left_w = 170
    gutter = 28
    right_x = left_x + left_w + gutter
    right_w = content_w - left_w - gutter

    pdf.setFillColor(BLUE)
    pdf.roundRect(left_x - 12, 42, left_w + 24, column_top - 30, 5, stroke=0, fill=1)

    left_y = column_top - 6
    left_y = section_label(pdf, "Core capabilities", left_x, left_y, left_w)
    capabilities = [
        "Systems thinking & problem framing",
        "Requirements engineering",
        "Functional modelling & system architecture",
        "Product development & technology integration",
        "Stakeholder analysis & field research",
        "Mechanical CAD & rapid prototyping",
        "Verification, validation & testing",
        "Multidisciplinary technical communication",
    ]
    for capability in capabilities:
        left_y = bullet(pdf, capability, left_x, left_y, left_w)
        left_y -= 5

    left_y -= 5
    left_y = section_label(pdf, "Supporting tools", left_x, left_y, left_w)
    tools = (
        "Mechanical CAD / 3D printing / fabrication / electronics & IoT / basic programming / "
        "design software including Figma and Illustrator"
    )
    left_y = draw_text(pdf, tools, left_x, left_y, left_w, size=8.2, leading=11.2, color=INK)

    left_y -= 8
    left_y = section_label(pdf, "Education", left_x, left_y, left_w)
    left_y = education(
        pdf,
        "BSc & MSc, Design & Innovation",
        "Technical University of Denmark",
        "2020 - 2026",
        left_x,
        left_y,
        left_w,
    )
    left_y = education(
        pdf,
        "Exchange semester",
        "University of Queensland",
        "2024",
        left_x,
        left_y,
        left_w,
    )
    left_y = education(
        pdf,
        "EUX Electrician",
        "EUC Sjaelland",
        "2013 - 2018",
        left_x,
        left_y,
        left_w,
    )

    right_y = column_top - 6
    right_y = section_label(pdf, "Experience", right_x, right_y, right_w)
    right_y = role(
        pdf,
        "Teaching Assistant",
        "Technical University of Denmark",
        "Feb - Jun 2025",
        [
            "Guided MSc students in applying systems thinking to complex engineering challenges.",
            "Supported structured analysis, technical reasoning and communication in project work.",
        ],
        right_x,
        right_y,
        right_w,
    )
    right_y = role(
        pdf,
        "Student Assistant",
        "SoilSense",
        "Sep 2023 - Jul 2024",
        [
            "Supported development and testing of second-generation IoT data loggers for soil-moisture monitoring.",
            "Turned field observations, hardware tests and customer feedback into product requirements and practical improvements.",
        ],
        right_x,
        right_y,
        right_w,
    )
    right_y = role(
        pdf,
        "Electrician",
        "Kemp & Lauritzen (most recent) and various",
        "Aug 2014 - Aug 2020",
        [
            "Installed, troubleshot and repaired electrical systems across demanding commercial and infrastructure settings.",
            "Contributed to high-voltage installation work at Copenhagen Airport under real safety, quality and coordination requirements.",
        ],
        right_x,
        right_y,
        right_w,
    )

    right_y -= 2
    right_y = section_label(pdf, "Selected project work", right_x, right_y, right_w)
    projects = [
        (
            "Master's thesis - technical product development",
            "Combined AI-assisted 3D analysis, mechanical CAD, physical test models and rapid prototypes to turn complex evidence into measurable product decisions.",
        ),
        (
            "Precision agriculture - IoT hardware",
            "Supported field trials, hardware evaluation and requirements for a data logger designed for real agricultural conditions.",
        ),
        (
            "Mechatronics - responsive game table",
            "Programmed and integrated sensors, power distribution, LEDs and fabricated components into a working physical system.",
        ),
    ]
    for title, description in projects:
        pdf.setFillColor(INK)
        pdf.setFont("Helvetica-Bold", 8.45)
        pdf.drawString(right_x, right_y, title)
        right_y -= 11
        right_y = draw_text(pdf, description, right_x, right_y, right_w, size=8.05, leading=10.5)
        right_y -= 7

    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(0.6)
    pdf.line(margin, 28, PAGE_W - margin, 28)
    pdf.setFillColor(MUTED)
    pdf.setFont("Helvetica", 7.3)
    pdf.drawString(margin, 16, "References and project details available on request.")
    pdf.drawRightString(PAGE_W - margin, 16, "Mikkel Birk Neumann")

    pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    target = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("output/pdf/Mikkel-Birk-Neumann-CV.pdf")
    generate(target)
