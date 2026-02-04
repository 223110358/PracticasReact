import express from "express";
import multiparty from "connect-multiparty"
import { UserController } from "../controllers/index.js"
import { mdAuth } from "../middlewares/authenticated.js";

const mdUpload = multiparty({uploadDir:"./uploads/avatar"})
const api = express.Router();

api.get("/user/me", [mdAuth.asureAuth], UserController.getMe);
api.patch("/user/me" ,[mdAuth.asureAuth,mdUpload], UserController.updateUser);
api.get("/user/", [mdAuth.asureAuth],UserController.getUsers);
api.get("/user/:id", [mdAuth.asureAuth],UserController.getUser);
api.get("/user/group/participants/:group_id", [mdAuth.asureAuth], UserController.GetUsersExceptParticipantsGroup);

export const userRoutes = api;