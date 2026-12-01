import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { generateInsights } from '../lib/api';

export default function Insights() {
  const { id } = useParams();
  const [insights, setInsights] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    generateInsights(id).then(setInsights);
  }, [id]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Insights</h2>
      {insights && insights.length > 0 ? (
        <div className="space-y-4">
          {insights.map((insight: any, index: number) => (
            <div key={index} className="card p-4">
              <h3 className="font-semibold mb-2">{insight.title}</h3>
              <p className="text-slate-600 mb-2">{insight.description}</p>
              <div className="text-xs text-slate-500">
                <span className="mr-4">Confidence: {(insight.confidence_score ?? 0).toFixed(2)}</span>
                <span>Type: {insight.insight_type}</span>
              </div>
              {insight.evidence && insight.evidence.length > 0 && (
                <div className="mt-3 p-2 bg-slate-50 rounded">
                  <h4 className="font-medium mb-1">Evidence</h4>
                  <pre className="text-xs">{JSON.stringify(insight.evidence, null, 2)}</pre>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-slate-500 py-8">No insights generated yet.</p>
      )}
    </div>
  );
}