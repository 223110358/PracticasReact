import express from "express";
import http from "http";
import { initSocketServer } from "./utils/socketServer.js";
import cors from "cors";
import bodyParser from "body-parser";
import morgan from "morgan";
import { authRoutes, userRoutes, ChatRoutes, chatMessageRoutes, groupRoutes, groupMessageRoutes } from "./routes/index.js";

const app = express();
const server = http.createServer(app);
initSocketServer(server);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static("uploads"));

app.use(cors());
app.use(morgan("dev"));

app.use("/api", authRoutes);
app.use("/api", userRoutes);
app.use("/api", ChatRoutes);
app.use("/api", chatMessageRoutes);
app.use("/api", groupRoutes);
app.use("/api", groupMessageRoutes);


export { server };
