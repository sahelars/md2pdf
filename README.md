# md2pdf

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/sahelars/md2pdf/blob/master/LICENSE.md)

A Node.js tool that converts Markdown files to professionally styled PDF documents with syntax highlighting.

## Features

- Full Markdown support (headings, lists, tables, blockquotes, etc.)
- Syntax highlighting for code blocks (JSON, JavaScript, Python, and 190+ languages)
- GitHub-inspired styling
- Automatic page numbering
- Timestamped output files

## Installation

```bash
npm install
```

## Usage

1. Place your Markdown file at `input/INPUT.md`
2. Run the conversion:

```bash
npm start
```

3. Find your PDF in `output/OUTPUT-{timestamp}.pdf`

## Project Structure

```
md2pdf/
├── input/
│   └── INPUT.md      # Your source Markdown file
├── output/           # Generated PDFs appear here
├── index.js          # Conversion script
├── package.json
├── README.md
└── styles.css        # PDF output styling
```

## Supported Markdown

- **Headings** (h1-h6)
- **Text formatting** (bold, italic, strikethrough)
- **Lists** (ordered, unordered, nested, task lists)
- **Code** (inline and fenced blocks with syntax highlighting)
- **Blockquotes**
- **Tables**
- **Links and images**
- **Horizontal rules**
- **HTML elements** (kbd, mark, sub, sup)

## Dependencies

- [markdown-it](https://github.com/markdown-it/markdown-it) - Markdown parser
- [highlight.js](https://highlightjs.org/) - Syntax highlighting
- [puppeteer](https://pptr.dev/) - PDF generation
