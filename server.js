const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

const items = [
  { id: 1, title: 'Apple AirPods Pro', desc: 'Active Noise Cancellation', icon: '🎧', tag: 'Hot' },
  { id: 2, title: 'Samsung Galaxy Watch 6', desc: 'Advanced Fitness Tracking', icon: '⌚️' },
  { id: 3, title: 'Logitech MX Master 3S', desc: 'Ergonomic Wireless Mouse', icon: '🖱️' }
];


const wait = ms => new Promise(res => setTimeout(res, ms));

app.get('/api/items', async (req, res) => {
  console.log('GET /api/items');

  console.log('Step 1 — Validating request...');
  await wait(700);

  console.log('Step 2 — Querying database...');
  await wait(900);

  console.log(`Step 3 — Found ${items.length} items`);
  await wait(600);

  console.log('Step 4 — Preparing response...');
  await wait(300);

  res.status(200).json(items);
  console.log('Response sent → 200 OK');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
