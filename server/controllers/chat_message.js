import { get } from "mongoose";
import { ChatMessage } from "../models/index.js";
import { getFilePath, io } from "../utils/index.js";

async function sendText(req, res) {
    const { chat_id, message } = req.body;
    const { user_id } = req.user;
    const chat_message = new ChatMessage({
        chat:chat_id, 
        user:user_id, 
        message,
    type:'text' 
    });

    try {
        await chat_message.save();
        res.status(201).send({ message: "Mensaje enviado" });
    }catch (error){
        console.error("Error al enviar el mensaje:", error);
        return res.status(400).send({ message: "Error en el servidor al enviar el mensaje", 
            details: error.message
        });
    }
};

async function sendImage(req,res) {
    const { chat_id } = req.body;
    const { user_id } = req.user;

    const chat_message = new ChatMessage({
        chat:chat_id, 
        user:user_id, 
        message: getFilePath(req.files.image),
        type:"IMAGE"
    });
    try {
        await chat_message.save();
        const data = await chat_message.populate("user");
        io.sockets.in(chat_id).emit("message", data);
        io.sockets.in(`${chat_id}._notify`).emit("message", data); 
        res.status(201).send({ message: "Imagen enviada" });
    } catch (error) {
        console.error("Error al enviar la imagen:", error);
        return res.status(400).send({ message: "Error en el servidor al enviar la imagen", 
            details: error.message
        });
    }
}

async function getAll(req, res) {
    const { chat_id } = req.params;
    try {
        const messages= await ChatMessage.find({chat:chat_id}).sort({
            createdAt:1
        }).populate("user");
        res.status(200).send({messages});
    }catch (error){
        res.status(500).send({ message: "Error en el servidor al obtener los mensajes", 
            details: error.message
         });
    }
}

async function getTotalMessage(req, res) {
    const { chat_id } = req.params;
    try {
        const total = await ChatMessage.countDocuments({chat:chat_id});
        res.status(200).json({totalMessages: total});
    }catch (error){
        comsole.error("Error al obtener el total de mensajes:", error);
        res.status(500).json({ message: "Error en el servidor al obtener el total de mensajes"});
    }
    
}

async function getLastMessage (req,res){
    const {chat_id} = req.params;
    try{
        const response = await ChatMessage.findOne({chat: chat_id}).sort({createdAt: -1});
        res.status(200).json(response || {});
    }catch(error){
        res.status(400).send({msg:"Error al obtener el último mensaje", details:error.message});
    }

}

export const chatMessageController = {
    sendText,
    sendImage,
    getAll,
    getTotalMessage,
    getLastMessage,
};