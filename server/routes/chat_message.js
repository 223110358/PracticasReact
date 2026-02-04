import express from 'express';
import multiparty from 'connect-multiparty';
import { chatMessageController } from '../controllers/index.js';
import {mdAuth} from '../middlewares/index.js';

const mdUpload = multiparty({ uploadDir: './uploads/image'});
const api = express.Router();

api.post('/chat/message', [mdAuth.asureAuth], chatMessageController.sendText);
api.post('/chat/message/image', [mdAuth.asureAuth,mdUpload], chatMessageController.sendImage);
api.get('/chat/message/:chat_id', [mdAuth.asureAuth], chatMessageController.getAll);
api.get('/chat/message/total/:chat_id', [mdAuth.asureAuth], chatMessageController.getTotalMessage);
api.get('/chat/message/last/:chat_id', [mdAuth.asureAuth], chatMessageController.getLastMessage); 

export const chatMessageRoutes = api;