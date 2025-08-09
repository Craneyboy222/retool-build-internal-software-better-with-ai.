import express from 'express';
import { json, urlencoded } from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';

const app = express();

app.use(helmet());
app.use(cors());
app.use(json());
app.use(urlencoded({ extended: true }));

// Example route
app.get('/api/tools', (req, res) => {
  res.status(200).json({ message: 'List of tools' });
});

export default app;
