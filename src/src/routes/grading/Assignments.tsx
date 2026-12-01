import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Button } from '@/components/ui';

interface Assignment {
  id: string;
  title: string;
  type: 'exam' | 'homework' | 'project' | 'bubble_sheet' | 'programming';
  status: 'draft' | 'published' | 'grading' | 'closed';
  createdAt: string;
  questionCount: number;
}

const AssignmentCard: React.FC<{ assignment: Assignment }> = ({ assignment }) => {
  const navigate = useNavigate();
  const handleView = () => navigate(`/grade/${assignment.id}`);

  return (
    <Card className="cursor-pointer hover:shadow-lg transition-shadow duration-200" onClick={handleView}>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-semibold">{assignment.title}</h3>
          <span className={`px-3 py-1 rounded-full text-sm
            ${assignment.status === 'published' ? 'bg-green-100 text-green-800' :
              assignment.status === 'grading' ? 'bg-yellow-100 text-yellow-800' :
              assignment.status === 'draft' ? 'bg-gray-100 text-gray-800' :
              'bg-red-100 text-red-800'}`}>
            {assignment.status}
          </span>
        </div>
        <p className="text-gray-600 mb-4">
          Type: {assignment.type.replace('_', ' ').toUpperCase()} |
          Questions: {assignment.questionCount}
        </p>
        <div className="text-right text-sm">
          <span className="text-gray-500">
            Created: {new Date(assignment.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Card>
  );
};

export default function Assignments() {
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState<'all' | 'exam' | 'homework' | 'project' | 'bubble_sheet' | 'programming'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'draft' | 'published' | 'grading' | 'closed'>('all');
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
        const mockAssignments: Assignment[] = [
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
      } catch (error) {
        console.error('Failed to fetch assignments:', error);
      } finally {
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

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Assignments</h1>
        <Button variant="primary" onClick={handleCreateAssignment}>
          Create Assignment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Filters - using native select */}
        <div className="mb-4">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as any)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="all">All Types</option>
            <option value="exam">Exam</option>
            <option value="homework">Homework</option>
            <option value="project">Project</option>
            <option value="bubble_sheet">Bubble Sheet</option>
            <option value="programming">Programming</option>
          </select>
        </div>

        <div className="mb-4">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <option value="all">All Status</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="grading">Grading</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full border-4 border-primary/20 border-primary w-12 h-12 mx-auto mb-4"></div>
          <p className="text-gray-500">Loading assignments...</p>
        </div>
      ) : filteredAssignments.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500">No assignments found matching your filters.</p>
          <Button variant="outline" onClick={handleCreateAssignment}>
            Create Your First Assignment
          </Button>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredAssignments.map(assignment => (
            <AssignmentCard key={assignment.id} assignment={assignment} />
          ))}
        </div>
      )}
    </div>
  );
}