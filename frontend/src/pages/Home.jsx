import { useState, useEffect } from 'react';
import Upload from '../components/Upload';
import { API } from '../api/api';

export default function Home() {
  const [jobId, setJobId] = useState(null);
  const [job, setJob] = useState(null);

  useEffect(() => {
    if (!jobId) return;
    const interval = setInterval(async () => {
      const res = await API.get(`/status/${jobId}`);
      setJob(res.data);
    }, 2000);
    return () => clearInterval(interval);
  }, [jobId]);

  return (
    <div>
      <Upload setJobId={setJobId} />
      {job && <p>Status: {job.status}</p>}
    </div>
  );
}
