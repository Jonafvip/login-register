import User from "../models/login/registerModel.js";
import bcrypt from "bcrypt";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (!username || !email || !password) {
      return res
        .status(404)
        .json({ message: "Por favor complete todos los campos" });
    }

    if (userExist) {
      return res
        .status(400)
        .json({ message: "Este email ya existe, por favor intente con otro" });
    }

    if (!email.endsWith("@gmail.com")) {
      return res.status(400).json({
        message: "Ingrese un correo Valido , ejemplo jonhdoe@gmail.com",
      });
    }

    if (password.length < 6) {
      return res
        .status(400)
        .json({ message: "La contraseña debe tener al menos 6 caracteres " });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const newUsuario = new User({
      username,
      email,
      password: passwordHash,
    });

    await newUsuario.save();
    res.status(201).json({ message: "Usuario creado con Exito" });
  } catch (error) {
    if (error.name === "validationError") {
      console.log(err.errors.email.message);
    }
    console.log("Algo salio mal", error.message);
    res
      .status(500)
      .json({ message: "Error interno del servidor", error: error.message });
  }
};
