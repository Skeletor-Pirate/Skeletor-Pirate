import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { agentAnalyze, queryDataset } from '../lib/api';
import { Send } from 'lucide-react';

export default function AIAnalyst() {
  const { id } = useParams();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const runAgent = async () => {
    if (!id) return;
    setLoading(true);
    const data = await agentAnalyze(id);
    setResult(data);
    setLoading(false);
  };

  const runQuery = async () => {
    if (!id || !query.trim()) return;
    setLoading(true);
    const data = await queryDataset(id, query);
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">AI Analyst</h2>
        <button className="btn-primary" onClick={runAgent} disabled={loading}>
          {loading ? 'Analyzing...' : 'Auto Analyze'}
        </button>
      </div>

      <div className="card p-4">
        <label className="block text-sm font-medium mb-2">Ask a question</label>
        <div className="flex gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Example: Show revenue by month"
            className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
          <button className="btn-primary" onClick={runQuery} disabled={loading}>
            <Send size={18} />
          </button>
        </div>
      </div>

      {result && (
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Result</h3>
          <pre className="text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96">{JSON.stringify(result, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}