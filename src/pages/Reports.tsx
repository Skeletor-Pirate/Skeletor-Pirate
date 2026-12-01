import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { generateReport } from '../lib/api';

export default function Reports() {
  const { id } = useParams();
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    generateReport(id, 'html').then((data) => {
      setReport(data);
    }).finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Reports</h2>
      <div className="card p-4">
        <div className="flex gap-3 mb-3">
          <button
            className="btn-secondary px-3 py-1 text-xs"
            onClick={() => generateReport(id, 'html').then((r) => setReport(r))}
          >
            HTML
          </button>
          <button
            className="btn-secondary px-3 py-1 text-xs"
            onClick={() => generateReport(id, 'markdown').then((r) => setReport(r))}
          >
            Markdown
          </button>
          <button
            className="btn-secondary px-3 py-1 text-xs"
            onClick={() => generateReport(id, 'json').then((r) => setReport(r))}
          >
            JSON
          </button>
        </div>
        {loading ? (
          <p className="text-center py-4">Generating report...</p>
        ) : report ? (
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Report Content</h3>
            <div className="bg-slate-50 p-4 rounded max-h-96 overflow-auto">
              <pre className="text-xs">{report?.content ?? 'No report data'}</pre>
            </div>
          </div>
        ) : (
          <p className="text-center text-slate-500 py-8">Generate a report to see results here.</p>
        )}
      </div>
    </div>
  );
}