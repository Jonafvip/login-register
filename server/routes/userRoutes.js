import express from "express";
import { registerUser } from "../controller/registerController.js";
import { loginUser } from "../controller/loginController.js";

const route = express.Router();

route.post("/registerUser", registerUser);
route.post("/loginUser", loginUser);

export default route;
