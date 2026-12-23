"""Build public/Jalen Arms - Resume.pdf.

Usage (from the repo root, needs `pip install reportlab`):
    python3 scripts/build_resume.py

Edit the content in the data section below. Wrap a phrase in **double
asterisks** to bold it inline.
"""

import re
from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

OUT = Path(__file__).resolve().parent.parent / "public" / "Jalen Arms - Resume.pdf"

# ---------------------------------------------------------------- data

NAME = "Jalen Arms"
HEADLINE = ".NET Engineer"
CONTACT = ["jalenarms@outlook.com", "linkedin.com/in/jalen-arms", "github.com/jalen-24"]

SUMMARY = (
    ".NET engineer building and operating backend services in production: distributed microservices, "
    "Azure Service Bus messaging, and Elasticsearch search for Carvana's digital wholesale auction. "
    "Previously built a shelter management platform from the ground up on ASP.NET Core and SQL Server "
    "for a healthcare nonprofit."
)

SKILLS = [
    ("Languages", "C#, SQL, TypeScript / JavaScript, Python"),
    ("Backend & Data", "ASP.NET Core, Azure Service Bus, event-driven architecture, GraphQL (Hot Chocolate, Fusion), "
                       "REST APIs, Elasticsearch, SQL Server, Cosmos DB, Marten, ETL"),
    ("Platform", "Azure (App Service, Container Apps, Functions, Blob Storage), Azure DevOps CI/CD, "
                 "Application Insights, Splunk, Datadog, Windows IIS, Git"),
    ("Frontend", "Blazor WASM, HTML, CSS"),
    ("Practices", "Agile / Scrum, cross-team collaboration, production support & on-call"),
]

ROLES = [
    {
        "company": "Carvana",
        "dates": "December 2025 \u2013 Present",
        "title": "Engineer II (promoted from Software Engineer, 2026)",
        "context": "ADESA Clear, Carvana's digital wholesale auction for first-party inventory and sellers "
                   "including BMW, Tesla, and Chase.",
        "bullets": [
            "Develop **.NET microservices** on Azure that automate daily listing creation for auction inventory.",
            "Decouple services with **Azure Service Bus** topics and subscriptions so each ships and scales on its own.",
            "Architect **event-driven** state machines for the inventory lifecycle, publishing domain events other teams consume.",
            "Own the Search API and **Elasticsearch** ingestion pipelines behind vehicle discovery, tuning index mappings.",
            "Compose **Hot Chocolate** subgraphs behind a Fusion gateway, giving client teams one typed **GraphQL** endpoint.",
            "Resolve production incidents on call with **Application Insights**, Splunk, and Datadog, fixing root causes.",
            "Align API contracts and shared service changes across 8-9 engineering teams within a Scrum process.",
        ],
    },
    {
        "company": "Community Bridges, Inc.",
        "dates": "March 2023 \u2013 December 2025",
        "title": "Software Engineer / Data Engineer",
        "bullets": [
            "Built a Clean Architecture **ASP.NET Core** API and **Blazor WASM** client from the ground up, replacing "
            "shelters' Excel workbooks as the system of record for HUD-mandated HMIS documentation.",
            "Built a real-time Blazor bedboard over live **SQL Server** data, replacing manual roster reconciliation.",
            "Built a metadata-driven templating engine in **C#** that adds new data models and HMIS fields without a redeploy.",
            "Implemented **RBAC**, field-level audit history, and e-signed PDF records for HIPAA and HUD compliance.",
            "Built **Python ETL** pipelines for monthly billing claims and large Excel/CSV imports into SQL Server.",
            "Shipped via **CI/CD** with automated tests and blue-green IIS slot swaps for zero-downtime releases.",
        ],
    },
    {
        "company": "HotSpot",
        "dates": "November 2024 \u2013 October 2025",
        "title": "Lead iOS Developer (Freelance)",
        "bullets": [
            "Migrated a UIKit app to **SwiftUI** and built an interactive Google Maps event map for event discovery.",
            "Built **Firebase Functions** that parse inbound event emails with the OpenAI API, removing manual event entry.",
        ],
    },
    {
        "company": "StarHealth",
        "dates": "November 2022 \u2013 January 2023",
        "title": "Software Developer",
        "bullets": [
            "Led a **T3 stack** migration (tRPC, Prisma) for end-to-end type safety and indexed the schema behind search.",
        ],
    },
]

EDUCATION = ("University of Arizona — Full-Stack Web Development Certificate", "2022")

# ---------------------------------------------------------------- styles

INK = colors.HexColor("#1a1a1a")
MUTED = colors.HexColor("#555555")
RULE = colors.HexColor("#cccccc")
MARGIN = 52.8

name_s = ParagraphStyle("name", fontName="Helvetica-Bold", fontSize=22, leading=26, alignment=TA_CENTER, textColor=INK)
head_s = ParagraphStyle("head", fontName="Helvetica", fontSize=11, leading=14, alignment=TA_CENTER, textColor=MUTED)
contact_s = ParagraphStyle("contact", fontName="Helvetica", fontSize=9.5, leading=12, alignment=TA_CENTER, textColor=MUTED)
body_s = ParagraphStyle("body", fontName="Helvetica", fontSize=9.5, leading=12.5)
section_s = ParagraphStyle("section", fontName="Helvetica-Bold", fontSize=11, leading=14, textColor=INK,
                           spaceBefore=8, spaceAfter=3)
skill_s = ParagraphStyle("skill", fontName="Helvetica", fontSize=9.3, leading=12, spaceAfter=1.5)
company_s = ParagraphStyle("company", fontName="Helvetica-Bold", fontSize=11.5, leading=14, textColor=INK)
dates_s = ParagraphStyle("dates", fontName="Helvetica", fontSize=9.5, leading=14, textColor=MUTED, alignment=2)
title_s = ParagraphStyle("title", fontName="Helvetica-Oblique", fontSize=9.5, leading=12, textColor=MUTED)
context_s = ParagraphStyle("context", fontName="Helvetica-Oblique", fontSize=8.7, leading=11, textColor=MUTED,
                           spaceAfter=1)
bullet_s = ParagraphStyle("bullet", fontName="Helvetica", fontSize=9.3, leading=12, leftIndent=12,
                          bulletIndent=2, spaceAfter=1.5)


def md(text: str) -> str:
    text = text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    return re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)


def two_col(left: Paragraph, right: Paragraph) -> Table:
    width = letter[0] - 2 * MARGIN - 12  # frame has 6pt padding per side
    t = Table([[left, right]], colWidths=[width * 0.62, width * 0.38])
    t.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
    ]))
    return t


def build() -> None:
    story = [
        Paragraph(NAME.upper(), name_s),
        Paragraph(HEADLINE, head_s),
        Paragraph("  |  ".join(CONTACT), contact_s),
        Spacer(1, 6),
        HRFlowable(width="100%", thickness=0.75, color=RULE, spaceAfter=6),
        Paragraph(md(SUMMARY), body_s),
        Paragraph("SKILLS", section_s),
    ]
    for label, items in SKILLS:
        story.append(Paragraph(f"<b>{md(label)}</b>&nbsp;&nbsp;{md(items)}", skill_s))

    story.append(Paragraph("EXPERIENCE", section_s))
    for i, role in enumerate(ROLES):
        block = [
            two_col(Paragraph(md(role["company"]), company_s), Paragraph(role["dates"], dates_s)),
            Paragraph(md(role["title"]), title_s),
        ]
        if role.get("context"):
            block.append(Paragraph(md(role["context"]), context_s))
        block += [Paragraph(md(b), bullet_s, bulletText="•") for b in role["bullets"]]
        if i < len(ROLES) - 1:
            block.append(Spacer(1, 5))
        story.append(KeepTogether(block))

    story.append(Paragraph("EDUCATION", section_s))
    story.append(two_col(Paragraph(md(EDUCATION[0]), body_s), Paragraph(EDUCATION[1], dates_s)))

    doc = SimpleDocTemplate(
        str(OUT), pagesize=letter, leftMargin=MARGIN, rightMargin=MARGIN, topMargin=40, bottomMargin=40,
        title="Jalen Arms - Resume", author="Jalen Arms",
    )
    doc.build(story)
    print(f"wrote {OUT} ({doc.page} page{'s' if doc.page != 1 else ''})")


if __name__ == "__main__":
    build()
