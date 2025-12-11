import express from 'express';
import { router as chatRouter  }   from './router/chatRouter.js';
export const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api',chatRouter);