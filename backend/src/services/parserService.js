const pdfParse = require('pdf-parse');

async function extractText(buffer) {
  const data = await pdfParse(buffer); // ← yahi use karna hai
  return data.text;
}

module.exports = { extractText };