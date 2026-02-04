import mongoose from "mongoose";
import { Group, GroupMessage } from "../models/index.js";
import { getFilePath } from "../utils/index.js";
import { User } from "../models/user.js";

function createGroup(req, res) {
  try {
    const body = {};
    for (const [k, v] of Object.entries(req.body || {})) {
      body[k.trim()] = v;
    }
    const files = {};
    for (const [k, v] of Object.entries(req.files || {})) {
      files[k.trim()] = v;
    }

    const group = new Group(body);
    group.creator = req.user?.user_id;

    let participants = JSON.parse(req.body.participants);
    participants.push(req.user.user_id);
    group.participants = participants;

    let raw = body.participants ?? body["participants[]"];

    if (Array.isArray(raw)) {
      group.participants = raw;
    } else if (typeof raw === "string") {
      const trimmed = raw.trim();
      if (trimmed) {
        try {
          const parsed = JSON.parse(trimmed);
          group.participants = Array.isArray(parsed) ? parsed : [parsed];
        } catch {
          const cleaned = trimmed
            .replace(/^[\[\(]+|[\]\)]+$/g, "")   
            .replace(/[“”‘’]/g, '"');            
          group.participants = cleaned
            .split(/[;,]\s*|\s*,\s*|\s+/)        
            .map(s => s.replace(/^"|"$/g, "").trim())
            .filter(Boolean);
        }
      } else {
        group.participants = [];
      }
    } else if (raw == null) {
      group.participants = [];
    }

    if (files.image) {
      const imagePath = getFilePath(files.image);
      group.image = imagePath || "";
    } else if (typeof body.image === "string") {
      group.image = body.image;
    }

    if (!body.name || !String(body.name).trim()) {
      return res.status(400).json({ error: "El nombre del grupo (name) es obligatorio." });
    }

    console.log("BODY(normalizado):", body);
    console.log("GROUP(a guardar):", group);

    group
      .save()
      .then(saved => res.status(201).json(saved))
      .catch(err => {
        console.error("createGroup save error:", err);
        res.status(500).json({ error: "No se pudo crear el grupo", details: err.message });
      });
  } catch (err) {
    console.error("createGroup error:", err);
    return res.status(500).json({ error: "Error inesperado", details: err.message });
  }
}

function toObjectIdSafe(id) {
  if (!id) return null;
  const isHex24 = typeof id === "string" && /^[a-fA-F0-9]{24}$/.test(id);
  try {
    return new mongoose.Types.ObjectId(isHex24 ? id : id.toString());
  } catch {
    return null;
  }
}

export async function getAllGroups(req, res) {
  try {
    const rawId = req.user?.user_id || req.user?._id || req.user?.id;
    const userId = toObjectIdSafe(rawId);
    if (!userId) {
      return res
        .status(401)
        .json({ msg: "Usuario no autenticado o user_id inválido." });
    }

    const page = Math.max(parseInt(req.query.page ?? "1", 10), 1);
    const limit = Math.min(
      Math.max(parseInt(req.query.limit ?? "50", 10), 1),
      100
    );
    const skip = (page - 1) * limit;

    const filter = {
      $or: [{ participants: userId }, { creator: userId }],
    };

    const [groups, total] = await Promise.all([
      Group.find(filter)
        .sort({ updatedAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("creator", "_id name email avatar image")
        .populate("participants", "_id name email avatar image")
        .lean({ virtuals: true }),
      Group.countDocuments(filter),
    ]);

    const arrayGroups = []; 
                for (const group of groups) {
            const response = await GroupMessage.findOne({ group: group._id })
                .sort({ createdAt: -1 })
            arrayGroups.push({
                ...group._doc,
                last_message_date : response ? response.createdAt : null
            });
        }

    return res.status(200).json({
      page,
      limit,
      total,
      hasMore: skip + groups.length < total,
      data: groups,
      arrayGroups: arrayGroups,
    });

  } catch (error) {
    console.error("getAllGroups error:", error);
    return res.status(400).json({
      msg: "Error al obtener los grupos",
      details: error.message,
    });
  }
}

async function getGroup(req, res) {
    const groupId = req.params.id;
    try {
        const groupStorage = await Group.findById(groupId)
        .populate("creator")
        .populate("participants")
        .exec();
        if (!groupStorage) {
            res.status(404).send({ msg: "no se puede optener informacion del Grupo" });
        }
        res.status(200).send(groupStorage);
    }catch (error) {
        console.error("Error fetching group:", error);
        if (error.name === 'CastError') {
            res.status(400).send({ msg: "ID de grupo inválido" });
        }
        res.status(500).send({ msg: "Error al obtener el grupo" });
    }
}

async function updateGroup(req, res) {
  const { id } = req.params;
    const { name } = req.body;
    const updateData = {};   

    try{
        if(name){
            updateData.name = name;
        }

        if(req.files && req.files.image){
            const imagePath = getFilePath(req.files.image);
            updateData.image = imagePath;
        }

        const updatedGroup = await Group.findByIdAndUpdate(id, updateData, { new: true });
        if(!updatedGroup){
            return res.status(404).send({msg: "El grupo no existe"});
        }
        res.status(200).send({image: updatedGroup.image, name: updatedGroup.name});
    }catch(error){
        console.error(error);
        if(error.name === "CastError"){
            return res.status(400).send({msg:"El id del grupo no es valido", details:error.message});
        }
    }
}

async function exitGroup(req, res) {
    const { id } = req.params;
    const {user_id} = req.user;
    const group = await Group.findById(id);
    try{
        const group = await Group.findById(id);

        if(!group){
            return res.status(400).send({msg:"grupo no encontrado"})
        }
        group.participants= group.participants.filter(
            participantId => participantId.toString() !== user_id.toString()
        );
        await group.save();
        res.status(200).send({msg:"saliste del grupo correctamente"});
    }catch(error){
        console.error("error al salir del grupo", error);
        res.status(500).send({msg:"error al salir del grupo"});
    }   
}

async function AddParticipant(req, res) {
  const { id } = req.params;
  const {user_id} = req.body;
  const group = await Group.findById(id);
  const users = await User.find({_id: {$in: user_id}});
  
  const arrayObjectIds = [];

  users.forEach((user) => {
    arrayObjectIds.push(user._id);
    });
  if(!group){
      return res.status(400).send({msg:"grupo no encontrado"})
  }
  const newData = {
    ...group.doc,
    participants: ([...group.participants, ...user_id]),
  };
  
  await Group.findByIdAndUpdate(id,newData);
  res.status(200).send({msg:"participantes agregados correctamente"});
}

 async function banParticipant(req, res) {
  try {
    const { group_id, user_id } = req.body;

    if (!group_id || !user_id) {
      return res.status(400).json({ error: "group_id y user_id son requeridos" });
    }
    if (!mongoose.Types.ObjectId.isValid(group_id) || !mongoose.Types.ObjectId.isValid(user_id)) {
      return res.status(400).json({ error: "IDs inválidos" });
    }

    const group = await Group.findById(group_id).select("name creator participants");
    if (!group) return res.status(404).json({ error: "Grupo no encontrado" });

    const before = group.participants.length;
    // Mongoose-friendly
    group.participants.pull(new mongoose.Types.ObjectId(user_id));
    const after = group.participants.length;

    if (before === after) {
      return res.status(200).json({ message: "El usuario no estaba en el grupo", group });
    }

    await group.save();
    return res.status(200).json({ message: "Participante expulsado", group });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error al expulsar participante" });
  }
}

export const groupController = { 
  createGroup,
  getAllGroups,
  getGroup,
  updateGroup,
  exitGroup,
  AddParticipant,
  banParticipant,
};

