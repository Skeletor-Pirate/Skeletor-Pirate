import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { createDashboard } from '../lib/api';

export default function Dashboards() {
  const { id } = useParams();
  const [dashboard, setDashboard] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    createDashboard(id).then(setDashboard).finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Dashboards</h2>
      {loading ? (
        <p className="text-center py-8">Generating dashboard...</p>
      ) : dashboard ? (
        <div className="card p-4">
          <h3 className="font-semibold mb-2">Dashboard Config</h3>
          <pre className="text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96">{JSON.stringify(dashboard, null, 2)}</pre>
        </div>
      ) : (
        <p className="text-center text-slate-500 py-8">No dashboard generated yet.</p>
      )}
    </div>
  );
}