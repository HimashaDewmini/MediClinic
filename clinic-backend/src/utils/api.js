import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api'; // adjust if your backend runs elsewhere

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// ---------- Message APIs ----------
export const getConversations = async (userId) => {
  const response = await api.get(`/messages/conversations/${userId}`);
  return response.data;
};


export const getMessages = async (conversationId) => {
  const response = await api.get(`/messages/conversation/${conversationId}`);
  return response.data;
};

export const sendMessage = async (messageData) => {
  const response = await api.post('/messages/send', messageData);
  return response.data;
};

// ---------- Doctor APIs (if needed) ----------
export const doctorAPI = {
  getAll: async () => (await api.get('/doctors')).data,
};

// ---------- Patient APIs (if needed) ----------
export const patientAPI = {
  getAll: async () => (await api.get('/patients')).data,
};

// ---------- Appointment APIs (if needed) ----------
export const appointmentAPI = {
  getAll: async () => (await api.get('/appointments')).data,
};
