const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  name: String,
  email: String,
  text: String,
  score: Number,

  // 🔥 NEW FIELD (IMPORTANT)
  jobId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Job",
    required: true,
  },
  analysis: {
  matched: [String],
  missing: [String],
}

}, { timestamps: true });
resumeSchema.index({ email: 1, jobId: 1 }, { unique: true });
module.exports = mongoose.model("Resume", resumeSchema);