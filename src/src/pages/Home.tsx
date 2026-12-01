import { useNavigate } from 'react-router-dom';
import { Upload, Brain, BarChart3, Cpu, LineChart } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900">AI Data Scientist Platform</h2>
        <p className="mt-2 text-slate-600">
          Upload a dataset and let the platform profile, analyze, visualize, and explain it automatically.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <FeatureCard icon={<Brain size={20} />} title="Automated Analysis" description="Auto EDA, statistics, anomaly detection, and insight discovery." />
        <FeatureCard icon={<BarChart3 size={20} />} title="Visualization" description="Intelligent chart selection and dashboard generation." />
        <FeatureCard icon={<Cpu size={20} />} title="Machine Learning" description="Classification, regression, clustering with evaluation and explainability." />
      </div>

      <div className="card p-6">
        <UploadSection onUploaded={(id) => navigate(`/analyst/${id}`)} />
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-3 mb-2 text-primary-700">{icon}<h3 className="font-semibold">{title}</h3></div>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}

function UploadSection({ onUploaded }: { onUploaded: (id: string) => void }) {
  const handleFile = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    const form = new FormData();
    form.append('file', file);
    const res = await fetch('/api/datasets', { method: 'POST', body: form });
    const data = await res.json();
    if (data.dataset_id) onUploaded(data.dataset_id);
  };

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Upload Dataset</h3>
      <p className="text-sm text-slate-500 mb-4">Supports CSV, Excel, JSON, Parquet, and SQLite.</p>
      <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 rounded-lg cursor-pointer hover:bg-slate-50">
        <Upload className="mb-2 text-slate-500" />
        <span className="text-sm text-slate-600">Click to upload</span>
        <input type="file" className="hidden" onChange={(e) => handleFile(Array.from(e.target.files || []))} />
      </label>
    </div>
  );
}