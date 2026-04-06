const pool = require('../config/db');

exports.createJob = async (id, imagePath) => {
  await pool.query(
    "INSERT INTO jobs(id, status, original_image) VALUES($1,$2,$3)",
    [id, 'pending', imagePath]
  );
};

exports.getJob = async (id) => {
  const res = await pool.query("SELECT * FROM jobs WHERE id=$1", [id]);
  return res.rows[0];
};

exports.updateJob = async (id, status, processedPath) => {
  await pool.query(
    "UPDATE jobs SET status=$1, processed_image=$2 WHERE id=$3",
    [status, processedPath, id]
  );
};
