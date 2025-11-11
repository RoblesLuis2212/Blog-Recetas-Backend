import { Router } from "express";
import {
  crearUsuario,
  listarUsuarios,
  login,
} from "../controllers/usuarios.controllers.js";
import validacionRegistroUsuarios from "../middlewares/validacionesUsuarios.js";
import validacionLogin from "../middlewares/validarLogin.js";

const router = Router();

router
  .route("/")
  .post(validacionRegistroUsuarios, crearUsuario)
  .get(listarUsuarios);
router.route("/login").post(validacionLogin, login);

export default router;
