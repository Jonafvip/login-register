import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import route from "./routes/userRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 7000;
const MONGO_URL = process.env.MONGO_URL;

app.use("/api", route);

const Connect_Db = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Conexion exitosa a la base de datos ");
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en el puerto ${PORT}`);
    });
  } catch (error) {
    console.log("conextion fallida ala base de datos", error.message);
  }
};
Connect_Db();
