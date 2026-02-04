import { server } from "./app.js";
import { IP_SERVER, PORT, DB_USER, DB_PASSWORD, DB_HOST } from "./constants.js";
import { Socket } from "socket.io";
import { io } from "./utils/socketServer.js";
import mongoose from "mongoose";

const mongoDbUrl=`mongodb+srv://${DB_USER}:${DB_PASSWORD}@${DB_HOST}/`;
async function conectDB() {
    try {
    await mongoose.connect(mongoDbUrl,{
      useUnifiedTopology: true,
    });
        server.listen(PORT, () =>{
        console.log("Conexion al servidor exitosa")
        console.log("#API REST#")
        console.log(`http://${IP_SERVER}:${PORT}/api`)

        io.sockets.on("connection", (socket) => {
            console.log("usuario nuevo conectado")

            socket.on("disconnect", ()=>{
                console.log("usuario desconectado")
            });

            socket.io("unsuscribe", (room) =>{
                socket.join(room);
            });

            socket.io("unsuscribe", room =>{
                socket.leave(room);
            })
        });
    });
    }catch (error){
        console.error("error de conexion: ", error)
    }
}

conectDB();
