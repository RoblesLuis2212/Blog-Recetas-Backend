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

export const eliminarReceta = async (req, res) => {
  try {
    const recetaBuscada = await Receta.findByIdAndDelete(req.params.id);
    if (!recetaBuscada) {
      res.status(404).json({ mensaje: "Receta no encontrada" });
    }
    res.status(200).json({ mensaje: "Receta eliminada correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al eliminar la receta" });
  }
};

export const editarReceta = async (req, res) => {
  try {
    const recetaBuscada = await Receta.findByIdAndUpdate(
      req.params.id,
      req.body
    );
    if (!recetaBuscada) {
      res.status(404).json({ mensaje: "Receta no encontrada" });
    }
    res.status(200).json({ mensaje: "Receta editada correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al editar la receta" });
  }
};

export const obtenerRecetaID = async (req, res) => {
  try {
    const recetaBuscada = await Receta.findById(req.params.id);
    if (!recetaBuscada) {
      res.status(404).json({ mensaje: "Receta no encontrada" });
    }
    res.status(200).json(recetaBuscada);
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al obtener la receta" });
  }
};
