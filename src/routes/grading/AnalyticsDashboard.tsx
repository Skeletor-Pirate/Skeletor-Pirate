import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '@/components/ui';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from 'recharts';

interface AnalyticsData {
  assignment_id: string;
  total_submissions: number;
  graded_submissions: number;
  grading_progress: number;
  score_distribution: {
    mean: number;
    median: number;
    std: number;
    min: number;
    max: number;
    count: number;
  };
  question_stats: Record<string, {
    mean: number;
    median: number;
    pass_rate: number;
    attempted: number;
  }>;
  rubric_effectiveness: Record<string, {
    applications: number;
    coverage: number;
  }>;
  learning_gaps: Array<{
    question_id: string;
    criterion_description: string;
    affected_students: number;
    total_students: number;
    gap_percentage: number;
    recommendation: string;
  }>;
}

export default function AnalyticsDashboard() {
  const { id } = useParams<{ id: string }>();
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        // Mock analytics data
        const mockAnalytics: AnalyticsData = {
          assignment_id: id,
          total_submissions: 45,
          graded_submissions: 38,
          grading_progress: 0.84,
          score_distribution: {
            mean: 72.5,
            median: 75,
            std: 12.3,
            min: 45,
            max: 98,
            count: 38
          },
          question_stats: {
            q1: { mean: 8.5, median: 9, pass_rate: 0.85, attempted: 38 },
            q2: { mean: 6.2, median: 7, pass_rate: 0.62, attempted: 38 },
            q3: { mean: 9.1, median: 10, pass_rate: 0.91, attempted: 38 },
            q4: { mean: 4.8, median: 5, pass_rate: 0.48, attempted: 38 },
            q5: { mean: 7.9, median: 8, pass_rate: 0.79, attempted: 38 }
          },
          rubric_effectiveness: {
            c1: { applications: 35, coverage: 0.92 },
            c2: { applications: 28, coverage: 0.74 },
            c3: { applications: 32, coverage: 0.84 }
          },
          learning_gaps: [
            {
              question_id: 'q2',
              criterion_description: 'Algorithm efficiency',
              affected_students: 15,
              total_students: 38,
              gap_percentage: 39.5,
              recommendation: 'Review time complexity and optimization techniques'
            },
            {
              question_id: 'q4',
              criterion_description: 'Edge case handling',
              affected_students: 20,
              total_students: 38,
              gap_percentage: 52.6,
              recommendation: 'Practice handling boundary conditions and error cases'
            }
          ]
        };

        setAnalytics(mockAnalytics);
      } catch (error) {
        console.error('Failed to fetch analytics:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full border-4 border-indigo-500 border-t-transparent w-12 h-12"></div>
      </div>
    );
  }

  if (!analytics) {
    return <div className="text-center text-gray-500">No analytics data available</div>;
  }

  // Transform data for charts
  const questionData = Object.entries(analytics.question_stats).map(([id, stats]) => ({
    question: id.toUpperCase(),
    mean: stats.mean,
    median: stats.median,
    passRate: (stats.pass_rate * 100).toFixed(1)
  }));

  const gradeDistribution = [
    { range: '0-50', count: 3 },
    { range: '51-60', count: 4 },
    { range: '61-70', count: 7 },
    { range: '71-80', count: 12 },
    { range: '81-90', count: 8 },
    { range: '91-100', count: 4 }
  ];

  const scoreRangeData = gradeDistribution.map(d => ({
    name: d.range,
    students: d.count,
    fill: d.range.includes('91') ? '#22c55e' : d.range.includes('71') ? '#6366f1' : d.range.includes('51') ? '#f59e0b' : '#ef4444'
  }));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Grading Analytics</h1>
        <div className="text-sm text-gray-500">
          {analytics.graded_submissions} of {analytics.total_submissions} submissions graded
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-1">Total Submissions</div>
          <div className="text-3xl font-bold text-indigo-600">{analytics.total_submissions}</div>
        </Card>
        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-1">Grading Progress</div>
          <div className="text-3xl font-bold text-green-600">
            {(analytics.grading_progress * 100).toFixed(0)}%
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div
              className="bg-green-600 h-2 rounded-full"
              style={{ width: `${analytics.grading_progress * 100}%` }}
            ></div>
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-1">Average Score</div>
          <div className="text-3xl font-bold text-blue-600">
            {analytics.score_distribution.mean.toFixed(1)}
          </div>
          <div className="text-sm text-gray-400">
            Median: {analytics.score_distribution.median}
          </div>
        </Card>
        <Card className="p-6">
          <div className="text-sm text-gray-500 mb-1">Score Range</div>
          <div className="text-3xl font-bold text-purple-600">
            {analytics.score_distribution.min} - {analytics.score_distribution.max}
          </div>
          <div className="text-sm text-gray-400">
            Std Dev: {analytics.score_distribution.std.toFixed(1)}
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Question Performance */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Question Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={questionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="question" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="mean" fill="#6366f1" name="Mean Score" />
              <Bar dataKey="median" fill="#8b5cf6" name="Median Score" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Grade Distribution */}
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Grade Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={scoreRangeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" label={{ value: 'Score Range', position: 'bottom' }} />
              <YAxis label={{ value: 'Students', angle: -90, position: 'insideLeft' }} />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="students"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Learning Gaps */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Learning Gaps Identified</h3>
        <div className="space-y-4">
          {analytics.learning_gaps.map((gap, index) => (
            <div key={index} className="border rounded-lg p-4 bg-orange-50">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <span className="font-semibold text-orange-800">{gap.question_id}:</span>
                  <span className="ml-2 text-gray-700">{gap.criterion_description}</span>
                </div>
                <span className="px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-sm">
                  {gap.gap_percentage.toFixed(1)}% affected
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-2">
                {gap.affected_students} of {gap.total_students} students struggled with this concept
              </p>
              <div className="bg-orange-100 p-3 rounded">
                <p className="text-sm font-medium text-orange-900">
                  Recommendation: {gap.recommendation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Pass Rate by Question */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Pass Rate by Question</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart
            data={questionData}
            layout="vertical"
            margin={{ left: 50 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} unit="%" />
            <YAxis type="category" dataKey="question" />
            <Tooltip formatter={(value: any) => `${value}%`} />
            <Bar
              dataKey="passRate"
              fill="#22c55e"
              name="Pass Rate"
              radius={[0, 4, 4, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}