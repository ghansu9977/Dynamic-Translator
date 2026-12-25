import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { config } from './config.js';
import { auditRouter } from './routes/audit.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin(origin, cb) {
      if (!origin || config.allowedOrigins.includes(origin)) {
        return cb(null, true);
      }
      return cb(new Error('Origin not allowed'));
    },
    credentials: false,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'x-qa-token']
  })
);
app.use(express.json({ limit: '16kb' }));

app.use(
  '/v1/audit',
  rateLimit({
    windowMs: 60_000,
    max: 6,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many audit requests. Please wait a minute.' }
  })
);

app.use(auditRouter);

app.listen(config.port, config.host, () => {
  console.log(`website-qa-api listening on ${config.host}:${config.port}`);
});
