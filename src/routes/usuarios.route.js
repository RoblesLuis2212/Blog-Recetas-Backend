import { Router } from "express";
import {
  crearUsuario,
  listarUsuarios,
  login,
} from "../controllers/usuarios.controllers.js";
import validacionRegistroUsuarios from "../middlewares/validacionesUsuarios.js";

const router = Router();

router
  .route("/")
  .post(validacionRegistroUsuarios, crearUsuario)
  .get(listarUsuarios);
router.route("/login").post(login);

export default router;
