import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { analyzeDataset } from '../lib/api';

export default function Statistics() {
  const { id } = useParams();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    analyzeDataset(id).then(setStats);
  }, [id]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Statistics</h2>
      <pre className="text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96">{JSON.stringify(stats, null, 2)}</pre>
    </div>
  );
}