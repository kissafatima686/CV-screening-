const fs = require("fs");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

async function parseResume(filePath, fileName) {
  try {
    const fileBuffer = fs.readFileSync(filePath);
    let text = "";

    if (fileName.endsWith(".pdf")) {
      const data = await pdfParse(fileBuffer);
      text = data.text;
    } else if (fileName.endsWith(".docx")) {
      const result = await mammoth.extractRawText({ buffer: fileBuffer });
      text = result.value;
    } else {
      throw new Error("Unsupported file format");
    }

    // Clean up text (remove extra spaces, newlines)
    text = text.replace(/\s+/g, " ").trim();

    return text;
  } catch (error) {
    console.error("Resume parsing error:", error);
    throw new Error("Failed to parse resume");
  }
}

module.exports = { parseResume };
