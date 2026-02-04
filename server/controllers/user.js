import { Group, User } from "../models/index.js"
import { getFilePath } from "../utils/index.js";

async function getMe(req,res){
    const {user_id} = req.user;
    try{
        const response = await User.findById(user_id).select(["-password"]);
        if(!response){
            res.status(400).send({msg:"no se ha encontrado usuario"})
        }else{
            return res.status(200).send(response);
        }
    }catch{
            res.status(500).send({msg:"Error del servidor"})
    }
}

async function getUsers(req, res) {
  try {
    const {user_id} = req.user;
    const users = await User.find({_id: {$ne:user_id}}).select("-password");
    if (!users) {
      res.status(404).send({ message: "No hay usuarios" });
    } else {
      res.status(200).send(users);
    }
  } catch {
    res.status(500).send({ message: "Error en el servidor" });
  }
}

async function getUser (req,res){
    const {id} = req.params;
    try{
        const response = await User.findById(id).select(["-password"]);
        if(!response){
            res.status(400).send({msg:"no se ha encontrado el usuario"})
        }else{
            res.status(200).send(response)
        }
    }catch(error){
        res.status(500).send("error en el servidor")
    }
}

async function updateUser(req,res){
  const {user_id} = req.user;
  const UserData = req.body

  if(req.files.avatar){
    const imagePath = getFilePath(req.files.avatar);
    UserData.avatar=imagePath;

  }
  try {
    const response = await User.findByIdAndUpdate(user_id, UserData,{
      new:true,
    });

    if (!response){
      res.status(404).send({msg:"usuario no encontrado"})
    }else{
      res.status(200).send(response);
    }
  } catch (error) {
    res.status(500).send({message: "error en el servidor"})
  }
}

async function GetUsersExceptParticipantsGroup(req,res){
  const { group_id } = req.params;
  const group = await Group.findById(group_id);
  const participantsString = group.participants.toString();
  const participants = participantsString.split(",");
  const response = await User.find({_id: {$nin: participants}}).select("-password");
  if(!response){
    res.status(404).send({msg:"no hay usuarios disponibles"})
  }else{
    res.status(200).send(response);
  }
}

export const UserController = {
    getMe,
    getUsers,
    getUser,
    updateUser,
    GetUsersExceptParticipantsGroup,
}