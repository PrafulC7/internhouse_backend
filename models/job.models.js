const mongoose = require('mongoose');
// Tag Schema
const jobSchema = new mongoose.Schema({
jobTitle: {
      type: String,
      required: true,
      trim: true
    },

    companyName: {
      type: String,
      required: true,
      trim: true
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    salary: {
      type: Number,
      required: true
    },

    jobType: {
      type: String,
      enum: [
        "Full-time (On-site)",
        "Part-time (On-site)",
        "Full-time (Remote)",
        "Part-time (Remote)"
      ],
      required: true
    },

    jobDescription: {
      type: String,
      required: true,
      trim: true
    },

    requiredQualifications: {
      type: String,
      required: true,
      trim: true
    }
},
{
    timestamps: true
  });
module.exports = mongoose.model('Job', jobSchema);