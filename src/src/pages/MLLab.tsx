import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { analyzeDataset } from '../lib/api';

export default function MLLab() {
  const { id } = useParams();
  const [model, setModel] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const trainModel = async () => {
    if (!id) return;
    setLoading(true);
    // Simple approach: train a classification model on the first numeric column we can find
    setLoading(false);
  };

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">ML Lab</h2>
      <div className="card p-4">
        <button
          className="btn-primary w-full"
          onClick={trainModel}
          disabled={loading}
        >
          {loading ? 'Training...' : 'Train Model'}
        </button>
        {model && (
          <div className="mt-4 p-3 bg-slate-50 rounded">
            <h3 className="font-semibold mb-2">Model Results</h3>
            <pre className="text-xs">{JSON.stringify(model, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}