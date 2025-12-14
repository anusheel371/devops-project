const express = require('express');
const promClient = require('prom-client');

// Collect default metrics (CPU, memory, etc.)
promClient.collectDefaultMetrics();

const app = express();
const PORT = process.env.PORT || 5000;

// Custom histogram for request duration
const httpRequestDurationMicroseconds = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'code'],
  buckets: [0.1, 0.5, 1, 2, 5]
});

// Middleware to measure request duration
app.use((req, res, next) => {
  const end = httpRequestDurationMicroseconds.startTimer();
  res.on('finish', () => {
    end({ method: req.method, route: req.route?.path || req.path, code: res.statusCode });
  });
  next();
});

app.get('/', (req, res) => {
  res.send('<h1>Welcome to My DevOps Portfolio Project!</h1><p> Hope you will like this project! </p>');
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime() });
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', promClient.register.contentType);
  res.end(await promClient.register.metrics());
});

app.listen(PORT, () => {
  console.log(`App listening on port ${PORT}`);
});
