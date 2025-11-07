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

const router = Router();

router.route("/").post(validacionReceta, crearReceta).get(listarRecetas);
router
  .route("/:id")
  .delete(validacionidReceta, eliminarReceta)
  .put(validacionidReceta, validacionReceta, editarReceta)
  .get(validacionidReceta, obtenerRecetaID);

export default router;
