import express from "express";
import multiparty from "connect-multiparty";
import { GroupMessageController } from "../controllers/index.js";
import { mdAuth } from "../middlewares/index.js";

const mdUpload = multiparty({ uploadDir: "./uploads/image"});
const api = express.Router();


api.post("/group/message", [mdAuth.asureAuth], GroupMessageController.sendGroupMessage);
api.post("/group/message/image", [mdAuth.asureAuth, mdUpload], GroupMessageController.sendGroupImage);
api.get("/group/messages/:group_id", [mdAuth.asureAuth], GroupMessageController.getAllMessage);
api.get("/group/messages/last/:group_id", [mdAuth.asureAuth], GroupMessageController.getLastMessage);

export const groupMessageRoutes = api;