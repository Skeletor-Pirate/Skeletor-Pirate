import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { profileDataset } from '../lib/api';

export default function DataQuality() {
  const { id } = useParams();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    if (!id) return;
    profileDataset(id).then(setProfile);
  }, [id]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold">Data Quality</h2>
      {profile ? (
        <div className="space-y-4">
          <div className="card p-4">
            <h3 className="font-semibold mb-2">Overview</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-slate-500 text-sm">Quality Score</div>
                <div className="text-2xl font-bold">{profile?.quality_score != null ? `${profile.quality_score.toFixed(1)}` : 'N/A'}</div>
              </div>
              <div>
                <div className="text-slate-500 text-sm">Total Rows</div>
                <div className="text-2xl font-bold">{profile?.row_count ?? '-'}</div>
              </div>
              <div>
                <div className="text-slate-500 text-sm">Total Columns</div>
                <div className="text-2xl font-bold">{profile?.column_count ?? '-'}</div>
              </div>
              <div>
                <div className="text-slate-500 text-sm">Missing Cells</div>
                <div className="text-2xl font-bold">{profile?.total_missing_cells ?? '-'}</div>
              </div>
            </div>
          </div>
          <div className="card p-4">
            <h3 className="font-semibold mb-2">Column Quality</h3>
            {profile?.columns?.map((col: any, idx: number) => (
              <div key={idx} className="p-3 border-t border-slate-200">
                <div className="flex justify-between text-sm mb-1">
                  <span>{col.name}</span>
                  <span className="text-slate-500">{col.data_type}</span>
                </div>
                <div className="text-xs text-slate-500 space-y-1">
                  <div>Missing: {col.missing_count} ({col.missing_percent.toFixed(1)}%)</div>
                  <div>Unique: {col.unique_count}</div>
                  {col.is_identifier && <div className="text-xs text-red-500">Identifier</div>}
                  {col.is_constant && <div className="text-xs text-red-500">Constant</div>}
                </div>
              </div>
            )) || <p className="text-center text-slate-500 py-4">No column data</p>}
          </div>
        </div>
      ) : (
        <p className="text-center text-slate-500 py-8">Loading data quality...</p>
      )}
    </div>
  );
}