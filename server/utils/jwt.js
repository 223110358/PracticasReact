import jsonwebtoken from "jsonwebtoken";
import { JWT_SECRET_KEY } from "../constants.js";

function nowSec() {
  return Math.floor(Date.now() / 1000);
}

function createAccessToken(user) {
  if (!JWT_SECRET_KEY) throw new Error("JWT_SECRET_KEY no está definido");
  const payload = {
    token_type: "access",
    user_id: String(user._id),
    iat: nowSec(),
    exp: nowSec() + 60 * 60 * 24, // 24h
  };
  return jsonwebtoken.sign(payload, JWT_SECRET_KEY);
}

function createRefreshToken(user) {
  if (!JWT_SECRET_KEY) throw new Error("JWT_SECRET_KEY no está definido");
  const payload = {
    token_type: "refresh",
    user_id: String(user._id),
    iat: nowSec(),
    exp: nowSec() + 60 * 60 * 24 * 30,
  };
  return jsonwebtoken.sign(payload, JWT_SECRET_KEY);
}

function verifyToken(token) {
  return jsonwebtoken.verify(token, JWT_SECRET_KEY); // lanza si es inválido/expirado
}

export const jwt = {
  createAccessToken,
  createRefreshToken,
  verifyToken,
  // HasExpiredToken,
};
