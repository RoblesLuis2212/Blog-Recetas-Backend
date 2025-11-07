import { Router } from "express";
import {
  crearReceta,
  editarReceta,
  eliminarReceta,
  listarRecetas,
  obtenerRecetaID,
} from "../controllers/recetas.controllers.js";
import validacionReceta from "../middlewares/validacionesReceta.js";

const router = Router();

router.route("/").post(validacionReceta, crearReceta).get(listarRecetas);
router
  .route("/:id")
  .delete(eliminarReceta)
  .put(validacionReceta, editarReceta)
  .get(obtenerRecetaID);

export default router;
