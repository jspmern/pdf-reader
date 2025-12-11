import express from 'express';
import { upload } from '../utils/upload.js';
import { chatControllerHandler } from '../controller/chatController.js';
import { uploadControllerHandler } from '../controller/uploadController.js';
export const router = express.Router();
router.post('/chat',chatControllerHandler);
router.post('/upload',upload.single('pdf') ,uploadControllerHandler);