#!/usr/bin/env node
import { readFileSync, existsSync } from "fs";
import { join, dirname, resolve, basename, extname } from "path";
import { fileURLToPath } from "url";
import { launch } from "puppeteer";
import hljs from "highlight.js";
import MarkdownIt from "markdown-it";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const styles = readFileSync(join(__dirname, "styles.css"), "utf-8");

const md = new MarkdownIt({
	html: true,
	linkify: true,
	typographer: true,
	highlight: function (str, lang) {
		if (lang && hljs.getLanguage(lang)) {
			try {
				return `<pre class="hljs"><code class="language-${lang}">${hljs.highlight(str, { language: lang }).value}</code></pre>`;
			} catch (_) {}
		}
		return `<pre class="hljs"><code>${md.utils.escapeHtml(str)}</code></pre>`;
	}
});

async function convertMarkdownToPdf(inputPath, outputPath) {
	try {
		console.log(`Converting file: ${inputPath}`);
		const markdown = readFileSync(inputPath, "utf-8");
		const htmlContent = md.render(markdown);

		const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Markdown Document</title>
    <style>${styles}</style>
</head>
<body>
    ${htmlContent}
</body>
</html>
        `;

		const browser = await launch({
			headless: "new",
			args: [
				"--no-sandbox",
				"--disable-setuid-sandbox",
				"--disable-gpu",
				"--disable-dev-shm-usage"
			]
		});

		const page = await browser.newPage();
		await page.setContent(fullHtml, { waitUntil: "networkidle0" });

		await page.pdf({
			path: outputPath,
			format: "A4",
			margin: {
				top: "20mm",
				right: "15mm",
				bottom: "20mm",
				left: "15mm"
			},
			printBackground: true,
			displayHeaderFooter: true,
			headerTemplate: "<div></div>",
			footerTemplate: `
                <div style="font-size: 9px; color: #666; width: 100%; text-align: center; padding: 10px 0;">
                    <span class="pageNumber"></span> / <span class="totalPages"></span>
                </div>
            `
		});

		await browser.close();

		console.log(`PDF generated: ${outputPath}`);
	} catch (error) {
		console.error("Error converting markdown to PDF:", error);
		process.exit(1);
	}
}

async function main() {
	const args = process.argv.slice(2);

	if (args.length === 0) {
		console.error("Usage: md2pdf <file.md>");
		process.exit(1);
	}

	const inputFile = resolve(process.cwd(), args[0]);

	if (!existsSync(inputFile)) {
		console.error(`Error: File not found: ${inputFile}`);
		process.exit(1);
	}

	const outputDir = dirname(inputFile);
	const timestamp = new Date()
		.toISOString()
		.replace(/[:.]/g, "-")
		.replace("T", "_")
		.slice(0, 19);
	const outputFileName =
		basename(inputFile, extname(inputFile)) + `-${timestamp}.pdf`;
	const outputFile = join(outputDir, outputFileName);

	await convertMarkdownToPdf(inputFile, outputFile);
}

main();
