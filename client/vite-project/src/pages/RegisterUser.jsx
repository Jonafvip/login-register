import "./RegisterUser.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Alerts } from "../components/Alerts";
import axios from "axios";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";

const initialState = {
  username: "",
  email: "",
  password: "",
};

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

export const RegisterUser = () => {
  const [dataValue, setdataValue] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [errorRegister, setErrorRegister] = useState(false);
  const navigate = useNavigate();
  const handleOnchange = (e) => {
    const { name, value } = e.target;
    setErrorRegister("");

    setdataValue((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorRegister(false);
    try {
      const response = await axios.post(
        "http://localhost:8000/api/registerUser",
        dataValue
      );
      console.log("Respuesta del servido", response.data);

      localStorage.setItem("email", dataValue.email);

      setdataValue(initialState);

      await wait(1500);
      setIsLoading(false);

      await wait(2000);
      setShowSuccess(true);
      navigate("/loginUser");
    } catch (error) {
      setIsLoading(false);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setErrorRegister(error.response.data.message);
      } else {
        setErrorRegister("Error al registrar usuario");
      }
    }
  };

  return (
    <div className="container" style={{ position: "relative" }}>
      {isLoading && (
        <div className="loading-overlay">
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress />
            <div className="loading-text">Registrando...</div>
          </Box>
        </div>
      )}
      <h1>Register</h1>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "39ch" } }}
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
        <div>
          {errorRegister && (
            <Alert severity="error" className="error-alert-enter">
              {errorRegister}
            </Alert>
          )}
          {showSuccess && <Alerts />}
          <Stack direction="row" spacing={2}>
            <Button variant="contained" className="buttom-space2" type="submit">
              Register
            </Button>
          </Stack>
        </div>
      </Box>
      <Link to="/">
        <Button className="back-button">Volver</Button>
      </Link>
    </div>
  );
};
