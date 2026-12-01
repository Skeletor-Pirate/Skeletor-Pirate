import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { analyzeDataset, generateInsights } from '../lib/api';

export default function EDA() {
  const { id } = useParams();
  const [stats, setStats] = useState<any>(null);
  const [insights, setInsights] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    analyzeDataset(id).then(setStats);
    generateInsights(id).then(setInsights);
  }, [id]);

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">Exploratory Data Analysis</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Statistics</h3>
          <pre className="text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96">{JSON.stringify(stats, null, 2)}</pre>
        </div>
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Insights</h3>
          <pre className="text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96">{JSON.stringify(insights, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}