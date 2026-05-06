const natural = require("natural");

const TfIdf = natural.TfIdf;

function calculateScore(jobDesc, resumeText) {
  const tfidf = new TfIdf();

  tfidf.addDocument(jobDesc);
  tfidf.addDocument(resumeText);

  const score = tfidf.tfidf(resumeText, 0); // compare with JD

  return score;
}

module.exports = { calculateScore };