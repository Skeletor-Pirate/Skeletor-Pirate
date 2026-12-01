import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Card } from '@/components/ui';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area, } from 'recharts';
export default function AnalyticsDashboard() {
    const { id } = useParams();
    const [analytics, setAnalytics] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                // Mock analytics data
                const mockAnalytics = {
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
            }
            catch (error) {
                console.error('Failed to fetch analytics:', error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, [id]);
    if (loading) {
        return (_jsx("div", { className: "flex items-center justify-center h-64", children: _jsx("div", { className: "animate-spin rounded-full border-4 border-indigo-500 border-t-transparent w-12 h-12" }) }));
    }
    if (!analytics) {
        return _jsx("div", { className: "text-center text-gray-500", children: "No analytics data available" });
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
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsx("h1", { className: "text-2xl font-bold", children: "Grading Analytics" }), _jsxs("div", { className: "text-sm text-gray-500", children: [analytics.graded_submissions, " of ", analytics.total_submissions, " submissions graded"] })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4", children: [_jsxs(Card, { className: "p-6", children: [_jsx("div", { className: "text-sm text-gray-500 mb-1", children: "Total Submissions" }), _jsx("div", { className: "text-3xl font-bold text-indigo-600", children: analytics.total_submissions })] }), _jsxs(Card, { className: "p-6", children: [_jsx("div", { className: "text-sm text-gray-500 mb-1", children: "Grading Progress" }), _jsxs("div", { className: "text-3xl font-bold text-green-600", children: [(analytics.grading_progress * 100).toFixed(0), "%"] }), _jsx("div", { className: "w-full bg-gray-200 rounded-full h-2 mt-2", children: _jsx("div", { className: "bg-green-600 h-2 rounded-full", style: { width: `${analytics.grading_progress * 100}%` } }) })] }), _jsxs(Card, { className: "p-6", children: [_jsx("div", { className: "text-sm text-gray-500 mb-1", children: "Average Score" }), _jsx("div", { className: "text-3xl font-bold text-blue-600", children: analytics.score_distribution.mean.toFixed(1) }), _jsxs("div", { className: "text-sm text-gray-400", children: ["Median: ", analytics.score_distribution.median] })] }), _jsxs(Card, { className: "p-6", children: [_jsx("div", { className: "text-sm text-gray-500 mb-1", children: "Score Range" }), _jsxs("div", { className: "text-3xl font-bold text-purple-600", children: [analytics.score_distribution.min, " - ", analytics.score_distribution.max] }), _jsxs("div", { className: "text-sm text-gray-400", children: ["Std Dev: ", analytics.score_distribution.std.toFixed(1)] })] })] }), _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [_jsxs(Card, { className: "p-6", children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Question Performance" }), _jsx(ResponsiveContainer, { width: "100%", height: 300, children: _jsxs(BarChart, { data: questionData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3" }), _jsx(XAxis, { dataKey: "question" }), _jsx(YAxis, {}), _jsx(Tooltip, {}), _jsx(Legend, {}), _jsx(Bar, { dataKey: "mean", fill: "#6366f1", name: "Mean Score" }), _jsx(Bar, { dataKey: "median", fill: "#8b5cf6", name: "Median Score" })] }) })] }), _jsxs(Card, { className: "p-6", children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Grade Distribution" }), _jsx(ResponsiveContainer, { width: "100%", height: 300, children: _jsxs(AreaChart, { data: scoreRangeData, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3" }), _jsx(XAxis, { dataKey: "name", label: { value: 'Score Range', position: 'bottom' } }), _jsx(YAxis, { label: { value: 'Students', angle: -90, position: 'insideLeft' } }), _jsx(Tooltip, {}), _jsx(Area, { type: "monotone", dataKey: "students", stroke: "#6366f1", fill: "#6366f1", fillOpacity: 0.6 })] }) })] })] }), _jsxs(Card, { className: "p-6", children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Learning Gaps Identified" }), _jsx("div", { className: "space-y-4", children: analytics.learning_gaps.map((gap, index) => (_jsxs("div", { className: "border rounded-lg p-4 bg-orange-50", children: [_jsxs("div", { className: "flex justify-between items-start mb-2", children: [_jsxs("div", { children: [_jsxs("span", { className: "font-semibold text-orange-800", children: [gap.question_id, ":"] }), _jsx("span", { className: "ml-2 text-gray-700", children: gap.criterion_description })] }), _jsxs("span", { className: "px-3 py-1 bg-orange-200 text-orange-800 rounded-full text-sm", children: [gap.gap_percentage.toFixed(1), "% affected"] })] }), _jsxs("p", { className: "text-sm text-gray-600 mb-2", children: [gap.affected_students, " of ", gap.total_students, " students struggled with this concept"] }), _jsx("div", { className: "bg-orange-100 p-3 rounded", children: _jsxs("p", { className: "text-sm font-medium text-orange-900", children: ["Recommendation: ", gap.recommendation] }) })] }, index))) })] }), _jsxs(Card, { className: "p-6", children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Pass Rate by Question" }), _jsx(ResponsiveContainer, { width: "100%", height: 250, children: _jsxs(BarChart, { data: questionData, layout: "vertical", margin: { left: 50 }, children: [_jsx(CartesianGrid, { strokeDasharray: "3 3" }), _jsx(XAxis, { type: "number", domain: [0, 100], unit: "%" }), _jsx(YAxis, { type: "category", dataKey: "question" }), _jsx(Tooltip, { formatter: (value) => `${value}%` }), _jsx(Bar, { dataKey: "passRate", fill: "#22c55e", name: "Pass Rate", radius: [0, 4, 4, 0] })] }) })] })] }));
}
