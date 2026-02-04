import { Chat, ChatMessage } from "../models/index.js";

async function create(req, res) {
    const { participant_id_one, participant_id_two } = req.body;
    try {
        const foundOne = await Chat.findOne({
            participant_one: participant_id_one,
            participant_two: participant_id_two
        });
        if (foundOne) {
            return res.status(200).send({ message: "El chat ya existe" });
        }
        const foundTwo = await Chat.findOne({
            participant_one: participant_id_two,
            participant_two: participant_id_one
        });
        if (foundTwo) {
            return res.status(200).send({ message: "El chat ya existe" });
        }

        // Si no existe ninguno, crea el chat
        const newChat = new Chat({
            participant_one: participant_id_one,
            participant_two: participant_id_two
        });

        const chatStorage = await newChat.save();
        return res.status(200).send(chatStorage)

    } catch (error) {
        console.error("Error al crear el chat:", error);
        return res.status(500).send({ message: "Error del servidor" });
    }
}

async function getAll(req,res) {
    try {
        const { user_id } = req.user;
        const chats = await Chat.find({
            $or: [{participant_one: user_id}, {participant_two:user_id}]
        })
        .populate("participant_one")
        .populate("participant_two")
        res.status(200).send(chats)
    } catch (error) {
        console.error("error al obtener los chats: ", error);
        return res.status(500).send({message:"Error interno del servidor al obtener los datos"})
    }
}

async function deleteChat(req,res) {
    const chat_id = req.params.id;

    Chat.findByIdAndDelete(chat_id)
    .then(deleted => {
        if (!deleted){
            return res.status(404).send({message:"Chat no encontrado"})
        }
        res.status(200).send({message:"Chat eliminado correctamente"})
    })
    .catch(error => {
        console.error('[deleteChat] Error: ' , error);
        if(error.name == 'CastError'){
            return res.status(400).send({message:"ID del chat no es valido"})
        }
        res.status(500).send({message:"Error en el servidor al eliminar el chat"})
    })
}

async function getChat(req, res) {
    const chat_id = req.params.id;
        try{
            const chatStorage = await Chat.findById(chat_id)
            .populate("participant_one")
            .populate("participant_two")
            
            const arrayChats = []
            for await (const chat of arrayChats) {
                const response = await ChatMessage.findOne({chat: chat._id}).sort({created_at: -1});
                arrayChats.push({
                    ...chat._doc,
                    last_message_data: response?.createAt || null,
                });
            }

            if(!chatStorage){
            return res.status(404).send({message: "Chat no encontrado"});
            }
            return res.status(200).send(chatStorage);
        }catch(error){
            console.error(error);
            res.status(500).send({message: "Error en el servidor al obtener el chat"});
        } 
    }

export const ChatController = {
    create,
    getAll,
    deleteChat,
    getChat,
};
