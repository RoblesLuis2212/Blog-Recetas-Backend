import { Router } from "express";
import {
  crearReceta,
  editarReceta,
  eliminarReceta,
  listarRecetas,
  obtenerRecetaID,
} from "../controllers/recetas.controllers.js";

const router = Router();

router.route("/").post(crearReceta).get(listarRecetas);
router
  .route("/:id")
  .delete(eliminarReceta)
  .put(editarReceta)
  .get(obtenerRecetaID);

export default router;
