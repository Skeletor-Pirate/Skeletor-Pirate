import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Textarea } from '@/components/ui';

interface RubricCriteria {
  id: string;
  description: string;
  points: number;
}

interface Rubric {
  questionId: string;
  criteria: RubricCriteria[];
}

interface Submission {
  id: string;
  studentId: string;
  studentName: string;
  fileName: string;
  fileUrl: string;
  ocrText: string;
  answerText: string;
  answerGroup?: string;
  status: 'pending' | 'graded';
  score?: number;
  comments: string[];
}

interface Assignment {
  id: string;
  title: string;
  type: 'exam' | 'homework' | 'project' | 'bubble_sheet' | 'programming';
  submissions: Submission[];
}

export default function GradingInterface() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [currentSubmissionIndex, setCurrentSubmissionIndex] = useState(0);
  const [rubric, setRubric] = useState<Rubric | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Mock data for grading interface
        const mockAssignment: Assignment = {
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

        const mockRubric: Rubric = {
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
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full border-4 border-primary/20 border-primary w-12 h-12 mx-auto mb-4"></div>
        <p className="text-gray-500">Loading grading interface...</p>
      </div>
    );
  }

  if (!assignment) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Assignment not found.</p>
        <Button variant="primary" onClick={() => navigate('/assignments')}>
          Back to Assignments
        </Button>
      </div>
    );
  }

  const currentSubmission = assignment.submissions[currentSubmissionIndex];

  const applyRubric = (pointsToAdd: number) => {
    setAssignment(prev => {
      if (!prev || !currentSubmission) return prev;
      const newScore = (currentSubmission.score || 0) + pointsToAdd;
      return {
        ...prev,
        submissions: prev.submissions.map(sub =>
          sub.id === currentSubmission.id
            ? { ...sub, score: newScore }
            : sub
        )
      };
    });
  };

  const addComment = (comment: string) => {
    setAssignment(prev => {
      if (!prev || !currentSubmission || !comment.trim()) return prev;
      return {
        ...prev,
        submissions: prev.submissions.map(sub =>
          sub.id === currentSubmission.id
            ? { ...sub, comments: [...sub.comments, comment] }
            : sub
        )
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">
              {currentSubmission.studentName}
            </h2>
            <p className="text-sm text-gray-500">
              Submission {currentSubmissionIndex + 1} of{" "}
              {assignment.submissions.length} | File:{" "}
              {currentSubmission.fileName}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={previousSubmission}
              disabled={currentSubmissionIndex === 0}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              onClick={nextSubmission}
              disabled={currentSubmissionIndex === assignment.submissions.length - 1}
            >
              Next
            </Button>
          </div>
        </div>

        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Student Answer</h3>
            <div className="bg-gray-50 p-4 rounded-md min-h-[200px] whitespace-pre-wrap font-mono text-sm">
              {currentSubmission.answerText}
            </div>

            <div className="mt-4 flex gap-2">
              <Button variant="outline" size="sm">
                AI Group Similar Answers
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.open(currentSubmission.fileUrl || '_blank', '_blank')}
              >
                View Original PDF
              </Button>
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Rubric</h3>
            {rubric?.criteria.map(criterion => (
              <div
                key={criterion.id}
                className="border-b last:border-b-0 py-3"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <p className="font-medium">{criterion.description}</p>
                    <p className="text-sm text-gray-500">Max: {criterion.points} points</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => applyRubric(criterion.points)}
                  >
                    +{criterion.points}
                  </Button>
                </div>
              </div>
            ))}
            <div className="mt-4 p-3 bg-blue-50 rounded">
              <p className="text-sm font-medium">
                Current Score: {currentSubmission.score || 0} / {rubric?.criteria.reduce(
                  (sum, c) => sum + c.points,
                  0
                )}
              </p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold mb-4">Instructor Comments</h3>
            <div className="space-y-2 mb-4">
              {currentSubmission.comments.map((comment, idx) => (
                <div key={idx} className="bg-gray-50 p-3 rounded">
                  <p className="text-sm">{comment}</p>
                </div>
              ))}
            </div>
            <Textarea
              value=""
              onChange={(e) => addComment(e.target.value)}
              placeholder="Add a comment..."
              className="w-full p-2 border rounded"
              rows={3}
            />
            <p className="text-xs text-gray-500 mt-1">
              Press Enter to add (managed in parent component)
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}