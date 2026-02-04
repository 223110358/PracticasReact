import express from 'express';
import multiparty from 'connect-multiparty';
import {mdAuth} from '../middlewares/index.js';
import {groupController} from '../controllers/index.js';

const mdUpload = multiparty({ uploadDir: './uploads/group' });

const api = express.Router();

api.post("/group",[mdAuth.asureAuth,mdUpload], groupController.createGroup);
api.get("/groups", [mdAuth.asureAuth], groupController.getAllGroups);
api.get("/group/:id", [mdAuth.asureAuth], groupController.getGroup);
api.patch("/group/exit/:id",[mdAuth.asureAuth],groupController.exitGroup);
api.patch("/group/add_participant/:id",[mdAuth.asureAuth],groupController.AddParticipant);
api.patch("/group/ban",[mdAuth.asureAuth],groupController.banParticipant); 
api.patch("/group/:id", [mdAuth.asureAuth, mdUpload], groupController.updateGroup);

export const groupRoutes = api;