// Simple mock delivery simulator broadcasting driver locations via Socket.IO
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(bodyParser.json());
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const simulators = new Map();

function lerp(a, b, t) { return a + (b - a) * t; }

function startSimulator({ orderId, start, end, durationMs = 120000, intervalMs = 2000, driverId = 'driver-mock-1' }) {
  if (simulators.has(orderId)) {
    clearInterval(simulators.get(orderId).timer);
    simulators.delete(orderId);
  }
  const startTime = Date.now();
  const timer = setInterval(() => {
    const elapsed = Date.now() - startTime;
    const t = Math.min(1, elapsed / durationMs);
    const lat = lerp(start.lat, end.lat, t);
    const lng = lerp(start.lng, end.lng, t);
    const payload = { orderId, driverId, lat, lng, progress: Math.round(t*100), timestamp: new Date().toISOString() };
    io.to(`order:${orderId}`).emit('driverLocation', payload);
    if (t >= 1) {
      clearInterval(timer);
      simulators.delete(orderId);
      io.to(`order:${orderId}`).emit('driverArrived', { orderId, driverId, timestamp: new Date().toISOString() });
    }
  }, intervalMs);
  simulators.set(orderId, { timer, meta: { orderId, start, end, durationMs, intervalMs, driverId } });
  return { orderId, start, end };
}

app.post('/simulate', (req, res) => {
  const { orderId, start, end, durationMs, intervalMs } = req.body;
  if (!orderId || !start || !end) return res.status(400).json({ error: 'orderId,start,end required' });
  const meta = startSimulator({ orderId, start, end, durationMs, intervalMs });
  res.json({ ok: true, meta });
});

app.post('/simulate/stop', (req, res) => {
  const { orderId } = req.body;
  const s = simulators.get(orderId);
  if (s) { clearInterval(s.timer); simulators.delete(orderId); return res.json({ ok: true }); }
  return res.json({ ok: false });
});

io.on('connection', socket => {
  socket.on('joinOrder', ({ orderId }) => { if (orderId) socket.join(`order:${orderId}`); });
  socket.on('leaveOrder', ({ orderId }) => { if (orderId) socket.leave(`order:${orderId}`); });
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log('Simulator listening on', PORT));
