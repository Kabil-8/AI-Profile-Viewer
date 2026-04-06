const { v4: uuidv4 } = require('uuid');
const jobModel = require('../models/jobModel');

exports.uploadImage = async (req, res) => {
  const jobId = uuidv4();
  await jobModel.createJob(jobId, req.file.path);
  res.json({ jobId });
};

exports.getStatus = async (req, res) => {
  const job = await jobModel.getJob(req.params.id);
  res.json(job);
};

exports.removeBg = async (req, res) => {
  const job = await jobModel.getJob(req.params.id);
  await jobModel.updateJob(req.params.id, 'completed', job.original_image);
  res.json({ message: "done" });
};
