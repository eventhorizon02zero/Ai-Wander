import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { createClient } from '@supabase/supabase-js';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('CRITICAL: SUPABASE_URL or SUPABASE_ANON_KEY is missing from environment variables.');
}

const supabase = createClient(supabaseUrl, supabaseKey);

// Gemini AI Setup
let genAI;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
} else {
  console.warn('WARNING: GEMINI_API_KEY is missing. AI features will not work.');
}

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'WanderWise API is running' });
});

// --- AI Endpoints ---

app.post('/api/ai/plan', async (req, res) => {
  try {
    if (!genAI) return res.status(503).json({ error: 'AI service unavailable' });
    
    const { prompt } = req.body;
    if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

    const response = await genAI.models.generateContent({
      model: 'gemini-1.5-flash', // Using 1.5 flash as a safe default
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
    });

    res.json({ result: response.text });
  } catch (error) {
    console.error('Gemini Error:', error);
    res.status(500).json({ error: 'AI generation failed: ' + error.message });
  }
});

// --- Trips Endpoints ---

app.get('/api/trips', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('trips')
      .select('*')
      .order('tab_index', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/trips', async (req, res) => {
  try {
    const { title, start_date, end_date, duration, status, image_url, tab_index, user_id } = req.body;
    
    const tripData = { 
      title, 
      start_date, 
      end_date, 
      duration, 
      status: status || '即将开始', 
      image_url, 
      tab_index: tab_index || 0,
      user_id: user_id || '00000000-0000-0000-0000-000000000000'
    };

    const { data, error } = await supabase
      .from('trips')
      .insert([tripData])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/trips/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const { data, error } = await supabase
      .from('trips')
      .update(updates)
      .eq('id', id)
      .select();

    if (error) throw error;
    res.json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/trips/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await supabase
      .from('trips')
      .delete()
      .eq('id', id);

    if (error) throw error;
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Notifications Endpoints ---

app.get('/api/notifications', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Expenses Endpoints ---

app.get('/api/expenses', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('expenses')
      .select('*, trips(title)');

    if (error) throw error;
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/expenses', async (req, res) => {
  try {
    const expense = req.body;
    const { data, error } = await supabase
      .from('expenses')
      .insert([expense])
      .select();

    if (error) throw error;
    res.status(201).json(data[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
