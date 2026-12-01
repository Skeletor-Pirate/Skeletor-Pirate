import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button } from '@/components/ui';
const AssignmentCard = ({ assignment }) => {
    const navigate = useNavigate();
    const handleView = () => navigate(`/grade/${assignment.id}`);
    return (_jsx(Card, { className: "cursor-pointer hover:shadow-lg transition-shadow duration-200", onClick: handleView, children: _jsxs("div", { className: "p-6", children: [_jsxs("div", { className: "flex justify-between items-start mb-4", children: [_jsx("h3", { className: "text-xl font-semibold", children: assignment.title }), _jsx("span", { className: `px-3 py-1 rounded-full text-sm
            ${assignment.status === 'published' ? 'bg-green-100 text-green-800' :
                                assignment.status === 'grading' ? 'bg-yellow-100 text-yellow-800' :
                                    assignment.status === 'draft' ? 'bg-gray-100 text-gray-800' :
                                        'bg-red-100 text-red-800'}`, children: assignment.status })] }), _jsxs("p", { className: "text-gray-600 mb-4", children: ["Type: ", assignment.type.replace('_', ' ').toUpperCase(), " | Questions: ", assignment.questionCount] }), _jsx("div", { className: "text-right text-sm", children: _jsxs("span", { className: "text-gray-500", children: ["Created: ", new Date(assignment.createdAt).toLocaleDateString()] }) })] }) }));
};
export default function Assignments() {
    const [assignments, setAssignments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterType, setFilterType] = useState('all');
    const [filterStatus, setFilterStatus] = useState('all');
    const navigate = useNavigate();
    useEffect(() => {
        // Fetch assignments from API
        const fetchAssignments = async () => {
            try {
                // TODO: Replace with actual API call
                // const response = await fetch('/api/assignments');
                // const data = await response.json();
                // setAssignments(data);
                // Mock data for now
                const mockAssignments = [
                    {
                        id: '1',
                        title: 'Midterm Exam - Computer Science',
                        type: 'exam',
                        status: 'published',
                        createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
                        questionCount: 5
                    },
                    {
                        id: '2',
                        title: 'Homework 3 - Data Structures',
                        type: 'homework',
                        status: 'grading',
                        createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
                        questionCount: 4
                    },
                    {
                        id: '3',
                        title: 'Final Project Proposal',
                        type: 'project',
                        status: 'draft',
                        createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
                        questionCount: 1
                    }
                ];
                setAssignments(mockAssignments);
            }
            catch (error) {
                console.error('Failed to fetch assignments:', error);
            }
            finally {
                setLoading(false);
            }
        };
        fetchAssignments();
    }, []);
    const filteredAssignments = assignments.filter(assignment => {
        const typeMatch = filterType === 'all' || assignment.type === filterType;
        const statusMatch = filterStatus === 'all' || assignment.status === filterStatus;
        return typeMatch && statusMatch;
    });
    const handleCreateAssignment = () => {
        navigate('/grade/new');
    };
    return (_jsxs("div", { className: "space-y-6", children: [_jsxs("div", { className: "flex justify-between items-center", children: [_jsx("h1", { className: "text-2xl font-bold", children: "Assignments" }), _jsx(Button, { variant: "primary", onClick: handleCreateAssignment, children: "Create Assignment" })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4", children: [_jsx("div", { className: "mb-4", children: _jsxs("select", { value: filterType, onChange: (e) => setFilterType(e.target.value), className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", children: [_jsx("option", { value: "all", children: "All Types" }), _jsx("option", { value: "exam", children: "Exam" }), _jsx("option", { value: "homework", children: "Homework" }), _jsx("option", { value: "project", children: "Project" }), _jsx("option", { value: "bubble_sheet", children: "Bubble Sheet" }), _jsx("option", { value: "programming", children: "Programming" })] }) }), _jsx("div", { className: "mb-4", children: _jsxs("select", { value: filterStatus, onChange: (e) => setFilterStatus(e.target.value), className: "w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", children: [_jsx("option", { value: "all", children: "All Status" }), _jsx("option", { value: "draft", children: "Draft" }), _jsx("option", { value: "published", children: "Published" }), _jsx("option", { value: "grading", children: "Grading" }), _jsx("option", { value: "closed", children: "Closed" })] }) })] }), loading ? (_jsxs("div", { className: "text-center py-12", children: [_jsx("div", { className: "animate-spin rounded-full border-4 border-primary/20 border-primary w-12 h-12 mx-auto mb-4" }), _jsx("p", { className: "text-gray-500", children: "Loading assignments..." })] })) : filteredAssignments.length === 0 ? (_jsxs("div", { className: "text-center py-12", children: [_jsx("p", { className: "text-gray-500", children: "No assignments found matching your filters." }), _jsx(Button, { variant: "outline", onClick: handleCreateAssignment, children: "Create Your First Assignment" })] })) : (_jsx("div", { className: "grid gap-6", children: filteredAssignments.map(assignment => (_jsx(AssignmentCard, { assignment: assignment }, assignment.id))) }))] }));
}
