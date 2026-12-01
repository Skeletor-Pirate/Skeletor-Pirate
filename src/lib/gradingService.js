import axios from 'axios';
const API_BASE = '/api';
// Assignment APIs
export const assignmentsApi = {
    async create(data) {
        const response = await axios.post(`${API_BASE}/assignments`, data);
        return response.data;
    },
    async list(filters) {
        const params = new URLSearchParams();
        if (filters?.course_id)
            params.append('course_id', filters.course_id);
        if (filters?.status)
            params.append('status', filters.status);
        const response = await axios.get(`${API_BASE}/assignments?${params.toString()}`);
        return response.data;
    },
    async get(assignmentId) {
        const response = await axios.get(`${API_BASE}/assignments/${assignmentId}`);
        return response.data;
    },
    async update(assignmentId, data) {
        const response = await axios.put(`${API_BASE}/assignments/${assignmentId}`, data);
        return response.data;
    },
    async publish(assignmentId) {
        const response = await axios.post(`${API_BASE}/assignments/${assignmentId}/publish`);
        return response.data;
    },
    async export(assignmentId, format = 'csv') {
        const response = await axios.get(`${API_BASE}/assignments/${assignmentId}/export?format=${format}`);
        return response.data;
    }
};
// Submission APIs
export const submissionsApi = {
    async create(data) {
        const response = await axios.post(`${API_BASE}/submissions`, data);
        return response.data;
    },
    async processOCR(submissionId) {
        const response = await axios.post(`${API_BASE}/submissions/${submissionId}/ocr`);
        return response.data;
    }
};
// Grading APIs
export const gradingApi = {
    async aiGrouping(assignmentId, questionId) {
        const response = await axios.post(`${API_BASE}/grading/ai-grouping`, {
            assignment_id: assignmentId,
            question_id: questionId
        });
        return response.data;
    },
    async applyRubric(data) {
        const response = await axios.post(`${API_BASE}/grading/apply-rubric`, data);
        return response.data;
    },
    async getAnalytics(assignmentId) {
        const response = await axios.get(`${API_BASE}/grading/analytics/${assignmentId}`);
        return response.data;
    }
};
// Regrade APIs
export const regradeApi = {
    async create(submissionId, questionId, reason) {
        const response = await axios.post(`${API_BASE}/regrade-requests`, {
            submission_id: submissionId,
            question_id: questionId,
            reason
        });
        return response.data;
    },
    async list(assignmentId) {
        const response = await axios.get(`${API_BASE}/regrade-requests/${assignmentId}`);
        return response.data;
    },
    async resolve(requestId, newScore, response) {
        const res = await axios.post(`${API_BASE}/regrade-requests/${requestId}/resolve`, {
            new_score: newScore,
            response
        });
        return res.data;
    }
};
