import axios from 'axios';
import { Trip, Notification, Expense } from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const tripService = {
  getTrips: async (): Promise<Trip[]> => {
    const response = await api.get('/trips');
    return response.data;
  },
  createTrip: async (trip: Partial<Trip>): Promise<Trip> => {
    const response = await api.post('/trips', trip);
    return response.data;
  },
  updateTrip: async (id: string, updates: Partial<Trip>): Promise<Trip> => {
    const response = await api.put(`/trips/${id}`, updates);
    return response.data;
  },
  deleteTrip: async (id: string): Promise<void> => {
    await api.delete(`/trips/${id}`);
  },
};

export const notificationService = {
  getNotifications: async (): Promise<Notification[]> => {
    const response = await api.get('/notifications');
    return response.data;
  },
};

export const expenseService = {
  getExpenses: async (): Promise<Expense[]> => {
    const response = await api.get('/expenses');
    return response.data;
  },
  createExpense: async (expense: Partial<Expense>): Promise<Expense> => {
    const response = await api.post('/expenses', expense);
    return response.data;
  },
};

export const aiService = {
  generatePlan: async (prompt: string): Promise<string> => {
    const response = await api.post('/ai/plan', { prompt });
    return response.data.result;
  },
};

export default api;
