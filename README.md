# md2pdf

[![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/sahelars/md2pdf/blob/master/LICENSE.md)

A Node.js tool that converts Markdown files to professionally styled PDF documents with syntax highlighting.

## Features

- Full Markdown support (headings, lists, tables, blockquotes, etc.)
- Syntax highlighting for code blocks (JSON, JavaScript, Python, and 190+ languages)
- GitHub-inspired styling
- Automatic page numbering

## Installation

To install dependencies:

```bash
npm install
```

To make the `md2pdf` command available globally on your system (for development):

```bash
npm link
```

Alternatively, you can install it globally from the project directory:

```bash
npm install -g .
```

## Usage

Run the command with your markdown file as an argument:

```bash
md2pdf FILE_NAME.md
```

The PDF will be generated in the same directory with the same name (e.g., `FILE_NAME.pdf`).

## Project Structure

```
md2pdf/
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
