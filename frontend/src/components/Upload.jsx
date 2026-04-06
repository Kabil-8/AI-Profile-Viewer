import { useState } from 'react';
import { API } from '../api/api';

export default function Upload({ setJobId }) {
  const [file, setFile] = useState(null);

  const upload = async () => {
    const formData = new FormData();
    formData.append('image', file);
    const res = await API.post('/upload', formData);
    setJobId(res.data.jobId);
  };

  return (
    <div>
      <input type="file" onChange={(e)=>setFile(e.target.files[0])}/>
      <button onClick={upload}>Upload</button>
    </div>
  );
}
