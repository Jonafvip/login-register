import "./RegisterUser.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const initialState = {
  username: "",
  email: "",
  password: "",
};
export const RegisterUser = () => {
  const [dataValue, setdataValue] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false)

  const handleOnchange = (e) => {
    const { name, value } = e.target;

    setdataValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:8000/api/registerUser",
        dataValue
      );
      console.log("Respuesta del servido", response.data);
      setdataValue(initialState);
    } catch (error) {
      setIsLoading(false);

      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        console.log(error.response.data.message);
      }
    }
  };

  return (
    <div className="container">
      {isLoading && <h1>Registrando...</h1>}
      <h1>Register</h1>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
        noValidate
        autoComplete="off"
        className="form"
        onSubmit={handleSubmit}
      >
        <TextField
          id="input-username"
          label="username"
          variant="outlined"
          type="text"
          className="input-box"
          onChange={handleOnchange}
          value={dataValue.username}
          name="username"
        />
        <TextField
          id="input-email"
          label="email"
          variant="outlined"
          type="email"
          className="input-box"
          onChange={handleOnchange}
          value={dataValue.email}
          name="email"
        />
        <TextField
          id="input-password"
          label="password"
          variant="outlined"
          type="password"
          className="input-box"
          onChange={handleOnchange}
          value={dataValue.password}
          name="password"
        />
        <Stack direction="row" spacing={2}>
          <Button variant="contained" className="buttom-space" type="submit">
            Register
          </Button>
        </Stack>
      </Box>
      <Link to="/">
        <Button>Volver</Button>
      </Link>
    </div>
  );
};
