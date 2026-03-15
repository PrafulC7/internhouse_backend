const express = require("express")
const app = express()
app.use(express.json())
const cors = require("cors");
const corsOptions = {
  origin: "*",
};
require("dotenv").config();
app.use(cors(corsOptions));
const {initializeDatabase} = require("./db/db.connect")
const Job = require("./models/job.models")

initializeDatabase();

app.get("/", async (req,res)=>{
  try{
res.send("Intern House")
  }catch(err){
res.status(404).json({error:"page not found"})
  }
})

// ==============================
// GET all jobs
// ==============================
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find();
    res.status(200).json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// GET single job by ID
// ==============================
app.get("/jobs/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// CREATE new job
// ==============================
app.post("/jobs", async (req, res) => {
  try {
    const newJob = new Job(req.body);

    const savedJob = await newJob.save();

    res.status(201).json(savedJob);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// ==============================
// Delete a job by id
// ==============================
  app.delete("/jobs/:id", async (req, res) => {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json({ message: "Job deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});  



// const PORT = 3000
// app.listen(PORT, ()=> {
//   console.log(`Server running on port ${PORT}`)
// })

export default app;