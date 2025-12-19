import User from "../models/login/registerModel.js";
import bcrypt from "bcrypt";

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!email || !password) {
      return res
        .status(404)
        .json({ message: "Por favor ingrese los campos correspondientes" });
    }

    if (!user) {
      return res
        .status(401)
        .json({ message: "Correo Incorrecto, vuelva a intentarlo" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "La contraseña ingresada es incorrecta ,intente de nuevo",
      });
    }

    res.status(200).json({
      message: "Sesion Iniciada Correctamente , ¡Bienvenido!",
      user: {
        id: user._id,
        username: user.username,
      },
    });
  } catch (error) {
    console.log("Algo salio mal");
    res.status(500).json({
      message: "Problemas con el servidor Interno , intente mas tarde",
      error: error.message,
    });
  }
};
