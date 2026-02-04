import { User } from "../models/index.js";
import bcrypt from "bcryptjs";
import { jwt } from "../utils/jwt.js";

async function register(req, res) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).send({ msg: "Email y password son obligatorios" });
    }

    const user = new User({ email: email.toLowerCase() });
    const salt = bcrypt.genSaltSync(10);
    user.password = bcrypt.hashSync(password, salt);

    const userStorage = await user.save();
    res.status(201).send(userStorage);
  } catch (error) {
    console.error("REGISTER_ERROR:", error);
    res.status(400).send({ msg: "Error al registrar el usuario" });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).send({ msg: "Email y password son obligatorios" });
    }

    const emailLower = email.toLowerCase();
    const userStorage = await User.findOne({ email: emailLower });

    if (!userStorage) return res.status(404).send({ msg: "Usuario no encontrado" });

    const ok = await bcrypt.compare(password, userStorage.password);
    if (!ok) return res.status(400).send({ msg: "Contraseña incorrecta" });

    const access = jwt.createAccessToken(userStorage);
    const refresh = jwt.createRefreshToken(userStorage);

    return res.status(200).send({ access, refresh });

  } catch (error) {
    console.error("LOGIN_ERROR:", error);
    res.status(500).send({ msg: "Error en el servidor" });
  }
}

async function refreshAccessToken(req, res) {
  
  try {
    const { refresh } = req.body || {};
    if (!refresh) return res.status(400).send({ msg: "Refresh token requerido" });
    const decoded = jwt.verifyToken(refresh);
    if (decoded.token_type !== "refresh") {
      return res.status(400).send({ msg: "Token ha expirado o no es el tipo correcto" });
    }
    const user = await User.findById(decoded.user_id);
    if (!user) return res.status(404).send({ msg: "Usuario no encontrado" });

    const access = jwt.createAccessToken(user);
    console.log(access)
    console.log("------------------")
    console.log(decoded)
    return res.status(200).send({ access });
  } catch (error) {
    console.error("REFRESH_ERROR:", error);
    return res.status(500).send({ msg: "Error en el servidor" });
  }
}

export const AuthController = {
  register,
  login,
  refreshAccessToken,
};
