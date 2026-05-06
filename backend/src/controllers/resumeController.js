const { extractText } = require("../services/parserService");
const { calculateScore } = require("../services/mlService");
const Job = require("../models/Job");
const Resume = require("../models/Resume");
const { analyzeMatch } = require("../services/analysisService");

exports.uploadResume = async (req, res) => {
  try {
    const text = await extractText(req.file.buffer);

    //  latest job fetch (simplify for now)
    const job = await Job.findOne().sort({ createdAt: -1 });

    if (!job) {
      return res.status(400).json({ error: "No job found" });
    }

    const score = calculateScore(job.description, text);

    const resume = await Resume.create({
      name: req.body.name,
      email: req.body.email,
      text: text,
      score: score,
    });

    res.status(201).json({
      message: "Resume uploaded & scored",
      score,
      resume,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getRankedResumes = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;

    const resumes = await Resume.find()
      .sort({ score: -1 })
      .limit(limit);

    res.json({
      total: resumes.length,
      resumes,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.uploadResume = async (req, res) => {
  try {
    const { jobId,email,name } = req.body;
     const existing = await Resume.findOne({ email, jobId });
    if (existing) {
      return res.status(400).json({
        error: "Candidate already applied for this job",
      });
    }
    if (!jobId) {
      return res.status(400).json({ error: "jobId required" });
    }

    const text = await extractText(req.file.buffer);

    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    const score = calculateScore(job.description, text);
    //analyssis
     const analysis = analyzeMatch(job.description, text);
    const resume = await Resume.create({
      name,
      email,
      text,
      score,
      jobId,
      analysis, // 🔥 link
    });

    res.status(201).json({
      message: "Resume uploaded & scored",
      score,
      analysis,
      resume,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getResumesByJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;

    const skip = (page - 1) * limit;
    const resumes = await Resume.find({ jobId })
      .sort({ score: -1 })
      .skip(skip)
      .limit(limit);

      const total = await Resume.countDocuments({ jobId });
    res.json({
      total,
      page,
      totalPages:Math.ceil(total/limit),
      resumes,
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};