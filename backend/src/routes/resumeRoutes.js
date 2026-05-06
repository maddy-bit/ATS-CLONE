const express = require("express");
const router = express.Router();

const upload = require("../utils/fileUpload");
const { uploadResume ,getRankedResumes,getResumesByJob} = require("../controllers/resumeController");

// single file upload
router.post("/", upload.single("resume"), uploadResume);

//new route
router.get("/ranked", getRankedResumes);
router.get("/job/:jobId", getResumesByJob);

module.exports = router;