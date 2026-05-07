const express=require('express');
const cors=require('cors');
const app=express();
const jobRoutes = require("./routes/jobRoutes");
const resumeRoutes = require("./routes/resumeRoutes");

//middleware
app.use(cors({
  origin: "*"
}));
app.use(express.json());
app.use("/api/jobs", jobRoutes);
app.use("/api/resume", resumeRoutes);

app.get("/",(req,res)=>{
    res.send("API running..");
});

module.exports=app;