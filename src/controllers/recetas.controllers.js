import { json } from "express";

export const prueba = (req, res) => {
  console.log("Desde el controlador de prueba");
  res.send("Desde el controlador de prueba");
};
