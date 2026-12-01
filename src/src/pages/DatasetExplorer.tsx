import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getDataset, profileDataset, analyzeDataset } from '../lib/api';

export default function DatasetExplorer() {
  const { id } = useParams();
  const [dataset, setDataset] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getDataset(id).then(setDataset);
    profileDataset(id).then(setProfile).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="p-6">Loading...</div>;
  if (!dataset) return <div className="p-6">Dataset not found</div>;

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-semibold">{dataset.name}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <MetricCard label="Rows" value={profile?.row_count ?? '-'} />
        <MetricCard label="Columns" value={profile?.column_count ?? '-'} />
        <MetricCard label="Quality Score" value={profile?.quality_score != null ? `${profile.quality_score.toFixed(1)}/100` : '-'} />
      </div>
      <div className="card p-4">
        <h3 className="font-semibold mb-2">Profile</h3>
        <pre className="text-xs bg-slate-50 p-3 rounded overflow-auto max-h-96">{JSON.stringify(profile, null, 2)}</pre>
      </div>
    </div>
  );
}

function MetricCard({ label, value }: { label: string; value: any }) {
  return (
    <div className="card p-4">
      <div className="text-xs text-slate-500">{label}</div>
      <div className="text-2xl font-semibold">{value}</div>
    </div>
  );
}