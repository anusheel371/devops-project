const express = require('express');
const promClient = require('prom-client');

const app = express();
const PORT = process.env.PORT || 5000;

/* ===========================
   PROMETHEUS METRICS
=========================== */

// Collect default system metrics
promClient.collectDefaultMetrics({ prefix: 'devops_' });

// Custom histogram for HTTP request duration
const httpRequestDurationSeconds = new promClient.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.1, 0.3, 0.5, 1, 2, 5]
});

// Middleware to track request duration
app.use((req, res, next) => {
  const end = httpRequestDurationSeconds.startTimer();
  res.on('finish', () => {
    end({
      method: req.method,
      route: req.route?.path || req.path,
      status_code: res.statusCode
    });
  });
  next();
});

/* ===========================
   ROUTES
=========================== */

// Home page (Beautiful UI)
app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>DevOps Portfolio</title>
<style>
body {
  margin: 0;
  font-family: Inter, system-ui, sans-serif;
  background: radial-gradient(circle at top, #1e3c72, #0f2027);
  color: #ffffff;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
}

.card {
  width: 90%;
  max-width: 960px;
  background: rgba(255,255,255,0.08);
  border-radius: 20px;
  padding: 50px;
  box-shadow: 0 30px 60px rgba(0,0,0,0.5);
  backdrop-filter: blur(14px);
}

h1 {
  font-size: 3.2rem;
  margin-bottom: 10px;
  background: linear-gradient(90deg,#00dbde,#fc00ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

p {
  font-size: 1.1rem;
  line-height: 1.8;
  color: #e5e5e5;
}

.grid {
  margin-top: 35px;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 16px;
}

.tile {
  padding: 14px;
  border-radius: 14px;
  background: rgba(255,255,255,0.12);
  text-align: center;
  font-weight: 600;
  transition: transform 0.2s ease, background 0.2s ease;
}

.tile:hover {
  transform: translateY(-6px);
  background: rgba(255,255,255,0.2);
}

.footer {
  margin-top: 40px;
  font-size: 0.9rem;
  color: #b8b8b8;
}
.footer span {
  color: #00dbde;
}
</style>
</head>
<body>
  <div class="card">
    <h1>DevOps Portfolio Project</h1>
    <p>
      A production-style Node.js application designed to demonstrate real-world
      DevOps practices including containerization, Kubernetes orchestration,
      AWS ECR image management, monitoring with Prometheus, and visualization
      using Grafana.
    </p>

    <div class="grid">
      <div class="tile">🐳 Docker</div>
      <div class="tile">☸ Kubernetes</div>
      <div class="tile">📦 AWS ECR</div>
      <div class="tile">📊 Prometheus</div>
      <div class="tile">📈 Grafana</div>
      <div class="tile">🐧 Linux</div>
      <div class="tile">🔁 Git</div>
      <div class="tile">⚙ CI/CD</div>
    </div>

    <div class="footer">
      Built with ❤️ by <span>Anusheel</span> · Running on port 5000
    </div>
  </div>
</body>
</html>
`);
});

// Health endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// Prometheus metrics endpoint
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', promClient.register.contentType);
  res.end(await promClient.register.metrics());
});

/* ===========================
   START SERVER
=========================== */

app.listen(PORT, () => {
  console.log(`🚀 DevOps app running on port ${PORT}`);
});
