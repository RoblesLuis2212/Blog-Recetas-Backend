import resultadoValidacion from "./resultadoValidacion.js";
import Usuario from "../models/usuarios.js";
import { body } from "express-validator";

const validacionRegistroUsuarios = [
  body("nombreUsuario")
    .notEmpty()
    .withMessage("el nombre de usuario es un dato obligatorio")
    .isLength({ min: 5, max: 50 })
    .withMessage("el nombre de usuario debe contener entre 5 y 50 caracteres"),
  body("email")
    .notEmpty()
    .withMessage("el email es un dato obligatorio")
    .isEmail()
    .withMessage("El email ingresado no es valido")
    .normalizeEmail()
    .custom(async (valor) => {
      const correoExistente = await Usuario.findOne({
        email: valor,
      });
      if (correoExistente) {
        throw new Error("El correo ingresado ya existe");
      }
      return true;
    }),
  body("password")
    .notEmpty()
    .withMessage("La contraseña es un dato obligatorio")
    .isLength({ min: 8 })
    .withMessage("La contraseña debe contener al menos 8 caracteres")
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/)
    .withMessage(
      "La contraseña debe incluir al menos una letra minuscula, una mayuscula, un numero y un caracter especial"
    ),
  (req, res, next) => resultadoValidacion(req, res, next),
];

export default validacionRegistroUsuarios;
