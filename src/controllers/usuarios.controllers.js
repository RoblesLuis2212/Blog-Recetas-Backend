import Usuario from "../models/usuarios.js";
import bcrypt from "bcrypt";
import generarJWT from "../middlewares/generarJWT.js";

export const crearUsuario = async (req, res) => {
  try {
    //Se define un numero de saltos
    const saltos = bcrypt.genSaltSync(10);
    //Se crea una contraseña hasheada
    const passwordEncriptado = bcrypt.hashSync(req.body.password, saltos);
    req.body.password = passwordEncriptado;
    //creamos un nuevo usuario
    const usuarioNuevo = new Usuario(req.body);
    await usuarioNuevo.save(); //Se guarda en la base de datos
    res.status(201).json({ mensaje: "Usuario creado correctamente" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al crear el usuario" });
  }
};

export const listarUsuarios = async (req, res) => {
  try {
    const respuesta = await Usuario.find({});
    if (!respuesta) {
      res.status(400).json({ mensaje: "No se encontraron usuarios" });
    }
    res.status(200).json(respuesta);
  } catch (err) {
    console.error(err);
    res
      .status(500)
      .json({ mensaje: "Ocurrio un error al listar los usuarios" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const usuarioBuscado = await Usuario.findOne({ email: req.body.email });
    //verificamos que el email exista
    if (!usuarioBuscado) {
      return res.status(400).json({ mensaje: "El usuario no existe" });
    }
    //verificar si la contraseña es correcta
    const passwordValido = bcrypt.compareSync(
      password,
      usuarioBuscado.password
    );
    if (!passwordValido) {
      return res.status(401).json({ mensaje: "contraseña incorrecta" });
    }
    //generar token
    const token = generarJWT(
      usuarioBuscado.nombreUsuario,
      usuarioBuscado.email
    );
    res
      .status(200)
      .json({
        mensaje: "inicio de sesion exitoso",
        usuario: usuarioBuscado.nombreUsuario,
        token,
      });
  } catch (err) {
    console.error(err);
    res.status(500).json({ mensaje: "Ocurrio un error al iniciar sesion" });
  }
};
