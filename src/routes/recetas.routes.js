import { Router } from "express";
import {
  crearReceta,
  listarRecetas,
} from "../controllers/recetas.controllers.js";

const router = Router();

router.route("/").post(crearReceta).get(listarRecetas);

export default router;
