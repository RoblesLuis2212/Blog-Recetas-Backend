import { Router } from "express";
import {
  crearReceta,
  editarReceta,
  eliminarReceta,
  listarRecetas,
  obtenerRecetaID,
} from "../controllers/recetas.controllers.js";
import validacionReceta from "../middlewares/validacionesReceta.js";
import validacionidReceta from "../middlewares/validacionIDReceta.js";
import verificarToken from "../middlewares/validarToken.js";

const router = Router();

router
  .route("/")
  .post(verificarToken, validacionReceta, crearReceta)
  .get(listarRecetas);
router
  .route("/:id")
  .delete(verificarToken, validacionidReceta, eliminarReceta)
  .put(verificarToken, validacionidReceta, validacionReceta, editarReceta)
  .get(validacionidReceta, obtenerRecetaID);

export default router;
