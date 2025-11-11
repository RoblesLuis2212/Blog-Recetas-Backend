import { body } from "express-validator";
import resultadoValidacion from "./resultadoValidacion.js";
import Receta from "../models/recetas.js";

const validacionReceta = [
  body("nombreReceta")
    .notEmpty()
    .withMessage("El nombre de la receta es un dato obligatorio")
    .isLength({ min: 5, max: 100 })
    .withMessage(
      "El nombre de la receta debe contener entre 5 y 100 caracteres"
    )
    .custom(async (valor, { req }) => {
      const recetaExistente = await Receta.findOne({
        nombreReceta: valor,
      });
      if (!recetaExistente) {
        return true;
      }
      if (req.params?.id && recetaExistente._id.toString() === req.params.id) {
        return true;
      }
      throw new Error("Ya existe una receta con este nombre");
    }),
  body("descripcion")
    .notEmpty()
    .withMessage("La descripcion es un dato obligatorio")
    .isLength({ min: 15, max: 200 })
    .withMessage("La descripcion debe contener entre 15 y 200 caracteres"),
  body("ingredientes")
    .notEmpty()
    .withMessage("Los ingredientes son un dato obligatorio")
    .isLength({ min: 10, max: 250 })
    .withMessage("Los ingredientes deben contener entre 10 y 250 caracteres"),
  body("preparacion")
    .notEmpty()
    .withMessage("La preparacion es un dato obligatorio")
    .isLength({ min: 20, max: 300 })
    .withMessage("La preparacion debe contener entre 20 y 300 caracteres"),
  body("imagen")
    .notEmpty()
    .withMessage("La imagen es un dato obligatorio")
    .matches(
      /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?(\.(jpg|jpeg|png|webp))$/
    )
    .withMessage(
      "La imagen debe cumplir con el formato de url de imagen con los siguiente formatos: jpg,jpeg,png,webp"
    ),
  body("categoria")
    .notEmpty()
    .withMessage("La categoria es un dato obligatorio")
    .isIn(["Platos Principales", "Postres", "Desayunos", "Bebidas"])
    .withMessage(
      `La categoria debe ser una de las siguientes: "Platos Principales", "Postres", "Desayunos", "Bebidas" `
    ),
  (req, res, next) => resultadoValidacion(req, res, next),
];

export default validacionReceta;
