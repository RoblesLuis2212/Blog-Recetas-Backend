import resultadoValidacion from "./resultadoValidacion.js";
import { body } from "express-validator";

const validacionLogin = [
  body("email").notEmpty().withMessage("El email es un dato obligatorio"),
  body("password")
    .notEmpty()
    .withMessage("La contraseña es un dato obligatorio"),
  (req, res, next) => resultadoValidacion(req, res, next),
];

export default validacionLogin;
