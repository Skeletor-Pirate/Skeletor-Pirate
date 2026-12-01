import axios from 'axios';

const API_BASE = '/api';

export interface Assignment {
  assignment_id: string;
  title: string;
  description: string;
  type: 'exam' | 'homework' | 'project' | 'bubble_sheet' | 'programming';
  questions: Question[];
  rubric?: Rubric;
  course_id?: string;
  due_date?: string;
  max_score: number;
  status: 'draft' | 'published' | 'grading' | 'closed';
  created_at: string;
  updated_at: string;
  published_at?: string;
}

export interface Question {
  id: string;
  text: string;
  points: number;
  type: 'short_answer' | 'essay' | 'multiple_choice' | 'code' | 'math';
}

export interface Rubric {
  [questionId: string]: RubricCriteria[];
}

export interface RubricCriteria {
  id: string;
  description: string;
  points: number;
}

export interface Submission {
  submission_id: string;
  assignment_id: string;
  student_id: string;
  student_name: string;
  file_url: string;
  file_name: string;
  answers: any[];
  status: 'submitted' | 'graded';
  ocr_text?: string;
  processed_answers?: ProcessedAnswer[];
  grades?: Record<string, Grade>;
  regrade_requests?: RegradeRequest[];
  created_at: string;
  updated_at: string;
}

export interface ProcessedAnswer {
  question_id: string;
  answer: string;
  bbox?: number[];
}

export interface Grade {
  score: number;
  comments: string[];
  graded_at: string;
}

export interface RegradeRequest {
  request_id: string;
  question_id: string;
  reason: string;
  status: 'pending' | 'resolved';
  created_at: string;
  new_score?: number;
  instructor_response?: string;
  resolved_at?: string;
}

export interface AIGroup {
  group_id: string;
  question_id: string;
  representative_answer: string;
  submissions: string[];
  confidence: number;
  suggested_score: number;
}

export interface GradingAnalytics {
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
  learning_gaps: LearningGap[];
}

export interface LearningGap {
  question_id: string;
  criterion_id: string;
  criterion_description: string;
  affected_students: number;
  total_students: number;
  gap_percentage: number;
  recommendation: string;
}

export interface ExportResult {
  format: 'csv' | 'json';
  content: string;
}

// Assignment APIs
export const assignmentsApi = {
  async create(data: Partial<Assignment>): Promise<{ assignment_id: string; title: string; status: string }> {
    const response = await axios.post(`${API_BASE}/assignments`, data);
    return response.data;
  },

  async list(filters?: { course_id?: string; status?: string }): Promise<{ assignments: Assignment[] }> {
    const params = new URLSearchParams();
    if (filters?.course_id) params.append('course_id', filters.course_id);
    if (filters?.status) params.append('status', filters.status);
    const response = await axios.get(`${API_BASE}/assignments?${params.toString()}`);
    return response.data;
  },

  async get(assignmentId: string): Promise<Assignment> {
    const response = await axios.get(`${API_BASE}/assignments/${assignmentId}`);
    return response.data;
  },

  async update(assignmentId: string, data: Partial<Assignment>): Promise<{ status: string; assignment_id: string }> {
    const response = await axios.put(`${API_BASE}/assignments/${assignmentId}`, data);
    return response.data;
  },

  async publish(assignmentId: string): Promise<{ status: string; assignment_id: string }> {
    const response = await axios.post(`${API_BASE}/assignments/${assignmentId}/publish`);
    return response.data;
  },

  async export(assignmentId: string, format: 'csv' | 'json' = 'csv'): Promise<ExportResult> {
    const response = await axios.get(`${API_BASE}/assignments/${assignmentId}/export?format=${format}`);
    return response.data;
  }
};

// Submission APIs
export const submissionsApi = {
  async create(data: {
    assignment_id: string;
    student_id: string;
    student_name: string;
    file_url: string;
    file_name: string;
    answers?: any[];
  }): Promise<{ submission_id: string; status: string }> {
    const response = await axios.post(`${API_BASE}/submissions`, data);
    return response.data;
  },

  async processOCR(submissionId: string): Promise<{
    submission_id: string;
    ocr_text: string;
    questions: ProcessedAnswer[];
  }> {
    const response = await axios.post(`${API_BASE}/submissions/${submissionId}/ocr`);
    return response.data;
  }
};

// Grading APIs
export const gradingApi = {
  async aiGrouping(assignmentId: string, questionId: string): Promise<{ groups: AIGroup[] }> {
    const response = await axios.post(`${API_BASE}/grading/ai-grouping`, {
      assignment_id: assignmentId,
      question_id: questionId
    });
    return response.data;
  },

  async applyRubric(data: {
    submission_id: string;
    question_id: string;
    score: number;
    comments?: string[];
  }): Promise<{ status: string; submission_id: string; score: number }> {
    const response = await axios.post(`${API_BASE}/grading/apply-rubric`, data);
    return response.data;
  },

  async getAnalytics(assignmentId: string): Promise<GradingAnalytics> {
    const response = await axios.get(`${API_BASE}/grading/analytics/${assignmentId}`);
    return response.data;
  }
};

// Regrade APIs
export const regradeApi = {
  async create(submissionId: string, questionId: string, reason: string): Promise<{ request_id: string; status: string }> {
    const response = await axios.post(`${API_BASE}/regrade-requests`, {
      submission_id: submissionId,
      question_id: questionId,
      reason
    });
    return response.data;
  },

  async list(assignmentId: string): Promise<{ regrade_requests: RegradeRequest[] }> {
    const response = await axios.get(`${API_BASE}/regrade-requests/${assignmentId}`);
    return response.data;
  },

  async resolve(requestId: string, newScore: number, response: string): Promise<{ status: string; request_id: string }> {
    const res = await axios.post(`${API_BASE}/regrade-requests/${requestId}/resolve`, {
      new_score: newScore,
      response
    });
    return res.data;
  }
};