import express from 'express';
import { config } from './config.js';
import { AuditRequestSchema } from './schemas/audit.schema.js';
import { runBoundedAudit } from './engine/runner.js';

const app = express();
app.use(express.json({ limit: '16kb' }));

let busy = false;

app.get('/healthz', (_req, res) => {
  res.status(200).json({ ok: true });
});

app.post('/run', async (req, res) => {
  const parsed = AuditRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Invalid worker payload.' });
  }
  if (busy) {
    return res.status(503).json({ error: 'Worker busy.' });
  }
  busy = true;
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(), config.maxJobMs);
  req.on('close', () => ac.abort());

  try {
    const report = await runBoundedAudit(parsed.data, ac.signal);
    return res.status(200).json(report);
  } catch (err: any) {
    if (ac.signal.aborted) {
      return res.status(504).json({ error: 'Worker deadline exceeded.' });
    }
    return res.status(500).json({ error: 'Worker execution failed.' });
  } finally {
    clearTimeout(timer);
    busy = false;
  }
});

app.listen(config.workerPort, config.host, () => {
  console.log(`qa-worker listening on ${config.host}:${config.workerPort}`);
});
