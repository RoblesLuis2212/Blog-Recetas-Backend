import mongoose, { Schema } from "mongoose";

const recetasSchema = new Schema(
  {
    nombreReceta: {
      type: String,
      minLenght: 5,
      maxLength: 100,
      required: true,
      unique: true,
    },
    descripcion: {
      type: String,
      minLenght: 15,
      maxLength: 200,
      required: true,
    },
    ingredientes: {
      type: String,
      minLenght: 10,
      maxLength: 250,
    },
    preparacion: {
      type: String,
      minLenght: 20,
      maxLength: 300,
      required: true,
    },
    imagen: {
      type: String,
      required: true,
      validate: {
        validator: (valor) => {
          const recExp =
            /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?(\.(jpg|jpeg|png|webp))$/;
          return recExp.test(valor);
        },
      },
    },
    categoria: {
      type: String,
      required: true,
      enum: ["Platos Principales", "Postres", "Desayunos", "Bebidas"],
    },
  },
  {
    timestamps: true,
  }
);

const Receta = mongoose.model("receta", recetasSchema);

export default Receta;
