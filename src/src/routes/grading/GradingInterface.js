import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Textarea } from '@/components/ui';
export default function GradingInterface() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [assignment, setAssignment] = useState(null);
    const [currentSubmissionIndex, setCurrentSubmissionIndex] = useState(0);
    const [rubric, setRubric] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Mock data for grading interface
                const mockAssignment = {
                    id,
                    title: 'Midterm Exam - Computer Science',
                    type: 'exam',
                    submissions: [
                        {
                            id: 's1',
                            studentId: 's1',
                            studentName: 'Alice Johnson',
                            fileName: 'alice_midterm.pdf',
                            fileUrl: '/sample-files/alice.pdf',
                            ocrText: 'def solve(arr): ...',
                            answerText: 'def solve(arr):\n    n = len(arr)\n    for i in range(n):\n        # process element\n        pass\n  return result',
                            answerGroup: 'g1',
                            status: 'pending',
                            comments: []
                        },
                        {
                            id: 's2',
                            studentId: 's2',
                            studentName: 'Bob Smith',
                            fileName: 'bob_midterm.pdf',
                            fileUrl: '/sample-files/bob.pdf',
                            ocrText: 'function solve(arr) { ... }',
                            answerText: 'function solve(arr) {\n  // implementation\n  return arr;\n}',
                            answerGroup: 'g2',
                            status: 'pending',
                            comments: []
                        }
                    ]
                };
                const mockRubric = {
                    questionId: 'q1',
                    criteria: [
                        { id: 'c1', description: 'Correct understanding of the problem', points: 3 },
                        { id: 'c2', description: 'Appropriate algorithm choice', points: 4 },
                        { id: 'c3', description: 'Correct implementation', points: 5 },
                        { id: 'c4', description: 'Code quality and style', points: 2 }
                    ]
                };
                setAssignment(mockAssignment);
                setRubric(mockRubric);
            }
            catch (error) {
                console.error('Failed to fetch data:', error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);
    if (loading) {
        return (_jsxs("div", { className: "text-center py-12", children: [_jsx("div", { className: "animate-spin rounded-full border-4 border-primary/20 border-primary w-12 h-12 mx-auto mb-4" }), _jsx("p", { className: "text-gray-500", children: "Loading grading interface..." })] }));
    }
    if (!assignment) {
        return (_jsxs("div", { className: "text-center py-12", children: [_jsx("p", { className: "text-gray-500", children: "Assignment not found." }), _jsx(Button, { variant: "primary", onClick: () => navigate('/assignments'), children: "Back to Assignments" })] }));
    }
    const currentSubmission = assignment.submissions[currentSubmissionIndex];
    const applyRubric = (pointsToAdd) => {
        setAssignment(prev => {
            if (!prev || !currentSubmission)
                return prev;
            const newScore = (currentSubmission.score || 0) + pointsToAdd;
            return {
                ...prev,
                submissions: prev.submissions.map(sub => sub.id === currentSubmission.id
                    ? { ...sub, score: newScore }
                    : sub)
            };
        });
    };
    const addComment = (comment) => {
        setAssignment(prev => {
            if (!prev || !currentSubmission || !comment.trim())
                return prev;
            return {
                ...prev,
                submissions: prev.submissions.map(sub => sub.id === currentSubmission.id
                    ? { ...sub, comments: [...sub.comments, comment] }
                    : sub)
            };
        });
    };
    const nextSubmission = () => {
        if (assignment && currentSubmissionIndex < assignment.submissions.length - 1) {
            setCurrentSubmissionIndex(currentSubmissionIndex + 1);
        }
    };
    const previousSubmission = () => {
        if (currentSubmissionIndex > 0) {
            setCurrentSubmissionIndex(currentSubmissionIndex - 1);
        }
    };
    return (_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [_jsxs("div", { className: "lg:col-span-2 space-y-4", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsxs("div", { children: [_jsx("h2", { className: "text-2xl font-bold", children: currentSubmission.studentName }), _jsxs("p", { className: "text-sm text-gray-500", children: ["Submission ", currentSubmissionIndex + 1, " of", " ", assignment.submissions.length, " | File:", " ", currentSubmission.fileName] })] }), _jsxs("div", { className: "flex gap-2", children: [_jsx(Button, { variant: "outline", onClick: previousSubmission, disabled: currentSubmissionIndex === 0, children: "Previous" }), _jsx(Button, { variant: "outline", onClick: nextSubmission, disabled: currentSubmissionIndex === assignment.submissions.length - 1, children: "Next" })] })] }), _jsx(Card, { children: _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Student Answer" }), _jsx("div", { className: "bg-gray-50 p-4 rounded-md min-h-[200px] whitespace-pre-wrap font-mono text-sm", children: currentSubmission.answerText }), _jsxs("div", { className: "mt-4 flex gap-2", children: [_jsx(Button, { variant: "outline", size: "sm", children: "AI Group Similar Answers" }), _jsx(Button, { variant: "outline", size: "sm", onClick: () => window.open(currentSubmission.fileUrl || '_blank', '_blank'), children: "View Original PDF" })] })] }) })] }), _jsxs("div", { className: "space-y-4", children: [_jsx(Card, { children: _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Rubric" }), rubric?.criteria.map(criterion => (_jsx("div", { className: "border-b last:border-b-0 py-3", children: _jsxs("div", { className: "flex justify-between items-start", children: [_jsxs("div", { className: "flex-1", children: [_jsx("p", { className: "font-medium", children: criterion.description }), _jsxs("p", { className: "text-sm text-gray-500", children: ["Max: ", criterion.points, " points"] })] }), _jsxs(Button, { variant: "outline", size: "sm", onClick: () => applyRubric(criterion.points), children: ["+", criterion.points] })] }) }, criterion.id))), _jsx("div", { className: "mt-4 p-3 bg-blue-50 rounded", children: _jsxs("p", { className: "text-sm font-medium", children: ["Current Score: ", currentSubmission.score || 0, " / ", rubric?.criteria.reduce((sum, c) => sum + c.points, 0)] }) })] }) }), _jsx(Card, { children: _jsxs("div", { className: "p-6", children: [_jsx("h3", { className: "text-lg font-semibold mb-4", children: "Instructor Comments" }), _jsx("div", { className: "space-y-2 mb-4", children: currentSubmission.comments.map((comment, idx) => (_jsx("div", { className: "bg-gray-50 p-3 rounded", children: _jsx("p", { className: "text-sm", children: comment }) }, idx))) }), _jsx(Textarea, { value: "", onChange: (e) => addComment(e.target.value), placeholder: "Add a comment...", className: "w-full p-2 border rounded", rows: 3 }), _jsx("p", { className: "text-xs text-gray-500 mt-1", children: "Press Enter to add (managed in parent component)" })] }) })] })] }));
}
