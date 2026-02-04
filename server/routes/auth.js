import express from "express";
import { AuthController } from "../controllers/index.js";
import { mdAuth } from "../middlewares/authenticated.js";

const api = express.Router();

api.post("/auth/register",AuthController.register)
api.post("/auth/login", AuthController.login)
api.post("/auth/refresh_access_token", AuthController.refreshAccessToken)
api.get("/auth/test_md", [mdAuth.asureAuth], (req, res) => {
    console.log("Datos del usuario autenticado");
    console.log(req.user);
    console.log("gggggggg");
    res.status(200).send({msg:"ok middleware"})
})

export const authRoutes=api;