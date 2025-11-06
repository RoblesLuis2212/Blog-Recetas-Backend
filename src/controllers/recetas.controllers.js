import { json } from "express";
import Receta from "../models/recetas.js";

export const crearReceta = async (req, res) => {
  try {
    const recetaNueva = new Receta(req.body);
    await recetaNueva.save();
    res.status(201).json({ mensaje: "Receta creada exitosamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al crear la receta" });
  }
};

export const listarRecetas = async (req, res) => {
  try {
    const respuesta = await Receta.find();
    if (!respuesta) {
      res.status(404).json({ mensaje: "Receta no encontrada" });
    }
    res.status(200).json(respuesta);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al listar las recetas" });
  }
};
