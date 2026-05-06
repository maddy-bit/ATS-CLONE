function extractKeywords(text) {
  return text
    .toLowerCase()
    .replace(/[^a-zA-Z0-9 ]/g, "")
    .split(" ")
    .filter(word => word.length > 2);
}

function analyzeMatch(jobDesc, resumeText) {
  const jobWords = extractKeywords(jobDesc);
  const resumeWords = extractKeywords(resumeText);

  const matched = jobWords.filter(word => resumeWords.includes(word));
  const missing = jobWords.filter(word => !resumeWords.includes(word));

  return {
    matched: [...new Set(matched)],
    missing: [...new Set(missing)],
  };
}

module.exports = { analyzeMatch };