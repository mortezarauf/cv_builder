# Pro CV Builder — Open-Source Python Edition

[🇮🇷 نسخه فارسی مستندات (Persian README)](./README.fa.md)

A modern, bilingual (**Persian RTL & English LTR**) interactive Resume / CV Builder built with **Python (Flask)**, **HTML5**, **CSS3**, and **Vanilla JavaScript**.

**Created by:** **Morteza Rauf** (مرتضی رئوف)

## Key Features
- **12 Professional Templates**: Categorized into *With Photo* / *Without Photo* and *Single-Page* / *Multi-Page* layouts, selectable via a blurred modal gallery.
- **Smart A4 & US Letter Pagination Engine**: Automatic multi-page splitting without orphaned headings, plus 1-click Single/Multi-page toggle and auto-fit scaling for every template.
- **Full Bilingual Support (FA / EN)**: Automatic Persian numeral conversion (`۰-۹`), custom Persian & English fonts, per-section alignment, font size, and page-break controls.
- **High-Resolution PDF Export**: Native browser rendering (`html-to-image` + `jsPDF`) with full Persian/Arabic ligature support and clean print layout.
- **Python REST API**: Save and share resumes online via `POST /api/resumes` and `GET /api/resumes/<id>`.

## Quick Start (Windows 1-Click)
1. Double-click `install.bat` to automatically create the `.venv` virtual environment and install all dependencies.
2. Double-click `run.bat` to start the local Flask server and open `http://127.0.0.1:5000` in your browser.

## Manual Start (Linux / macOS / Windows)

```bash
git clone https://github.com/your-username/pro-cv-builder.git
cd pro-cv-builder
python -m venv .venv
source .venv/bin/activate  # On Windows: .venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

## Running Tests

```bash
pytest
```

## Author & License
- **Author:** Morteza Rauf (مرتضی رئوف)
- **License:** Released under the [MIT License](LICENSE).