import axios from 'axios';

export const api = axios.create({ baseURL: '/api' });

export async function uploadDataset(file: File) {
  const form = new FormData();
  form.append('file', file);
  const { data } = await api.post('/datasets', form, { headers: { 'Content-Type': 'multipart/form-data' } });
  return data;
}

export async function profileDataset(id: string) {
  const { data } = await api.post(`/datasets/${id}/profile`);
  return data;
}

export async function analyzeDataset(id: string) {
  const { data } = await api.post(`/datasets/${id}/analyze`, { dataset_id: id, analysis_type: 'auto' });
  return data;
}

export async function queryDataset(id: string, query: string) {
  const { data } = await api.post('/query', { dataset_id: id, query });
  return data;
}

export async function detectAnomalies(id: string, column?: string) {
  const { data } = await api.post(`/datasets/${id}/anomalies`, null, { params: { column } });
  return data;
}

export async function generateInsights(id: string) {
  const { data } = await api.post(`/datasets/${id}/insights`);
  return data;
}

export async function getCorrelation(id: string) {
  const { data } = await api.post(`/datasets/${id}/correlation`);
  return data;
}

export async function trainModel(id: string, target: string) {
  const { data } = await api.post(`/datasets/${id}/train`, { dataset_id: id, target_column: target, algorithm: 'auto' });
  return data;
}

export async function createDashboard(id: string) {
  const { data } = await api.post(`/datasets/${id}/dashboard`);
  return data;
}

export async function generateReport(id: string, format = 'html') {
  const { data } = await api.post(`/datasets/${id}/report?format=${format}`);
  return data;
}

export async function agentAnalyze(id: string) {
  const { data } = await api.post('/agent/analyze', { dataset_id: id, analysis_type: 'auto' });
  return data;
}

export async function listDatasets() {
  const { data } = await api.get('/datasets');
  return data;
}

export async function getDataset(id: string) {
  const { data } = await api.get(`/datasets/${id}`);
  return data;
}