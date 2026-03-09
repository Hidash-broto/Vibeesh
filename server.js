const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/ram', (req, res) => {
  const os = require('os');
  const total = os.totalmem();
  const free = os.freemem();
  const used = total - free;
  res.json({
    total_mb: (total / 1024 / 1024).toFixed(2),
    used_mb: (used / 1024 / 1024).toFixed(2),
    free_mb: (free / 1024 / 1024).toFixed(2),
    used_percent: ((used / total) * 100).toFixed(2),
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
