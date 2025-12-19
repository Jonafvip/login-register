import express from "express";
import { registerUser } from "../controller/registerController.js";

const route = express.Router();

route.post("/registerUser", registerUser);

export default route;
