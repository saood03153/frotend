import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export async function uploadCV(file) {
  const formData = new FormData();
  formData.append('file', file);
  const res = await api.post('/upload-cv', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
}

export async function getStatus(cv_id) {
  const res = await api.get(`/status/${cv_id}`);
  return res.data;
}

export async function getDashboard(cv_id) {
  const res = await api.get(`/dashboard/${cv_id}`);
  return res.data;
}

export async function getRecommendations(cv_id) {
  const res = await api.get(`/recommendations/${cv_id}`);
  return res.data;
}

export async function sendChat(cv_id, message, history) {
  const res = await api.post('/chat', { cv_id, message, history });
  return res.data;
}
