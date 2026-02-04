// middlewares/auth.js
import { jwt } from "../utils/index.js";

function asureAuth(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) {
    return res
      .status(403)
      .send({ message: "La petición no tiene la cabecera de autenticación" });
  }

  // Soporta "Bearer <token>"
  const [scheme, rawToken] = auth.trim().split(/\s+/);
  if (!rawToken || !/^Bearer$/i.test(scheme)) {
    return res.status(401).send({ message: "Formato de autorización inválido" });
  }

  try {
    // verifyToken lanza si el token es inválido o expiró
    const payload = jwt.verifyToken(rawToken);

    // (Opcional) Requiere token de acceso
    if (payload.token_type !== "access") {
      return res.status(401).send({ message: "Tipo de token no permitido" });
    }

    // Compatibilidad total con tus controladores:
    // req.user con la forma que estás esperando
    req.user = { user_id: payload.user_id };

    // Además, info extendida en req.auth por si la necesitas
    req.auth = {
      userId: payload.user_id,
      tokenType: payload.token_type,
      iat: payload.iat,
      exp: payload.exp,
      token: rawToken,
    };

    return next();
  } catch (err) {
    if (err?.name === "TokenExpiredError") {
      return res.status(401).send({ message: "El token ha expirado" });
    }
    if (err?.name === "JsonWebTokenError" || err?.name === "NotBeforeError") {
      return res.status(401).send({ message: "El token no es válido" });
    }
    return res.status(401).send({ message: "No autorizado" });
  }
}

export const mdAuth = { asureAuth };
