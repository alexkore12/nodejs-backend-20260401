#!/usr/bin/env node
require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(require('helmet')());
app.use(require('cors')());
app.use(require('morgan')('combined'));
app.use(express.json({ limit: '1mb' }));
app.use((req, res, next) => { req.setTimeout(30000, () => res.status(408).json({error:'Request timeout'})); next(); });

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), uptime: process.uptime() });
});

app.get('/api/users', (req, res) => {
  res.json([
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
  ]);
});

app.post('/api/users', async (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: 'name and email required' });
  const id = Math.floor(Math.random() * 1000);
  res.status(201).json({ id, name, email, createdAt: new Date().toISOString() });
});

app.use((req, res) => { res.status(404).json({ error: 'Not found' }); });
app.use((err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => console.log(`Server on port ${PORT}`));
module.exports = app;
