import "./LoginUser.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import { useNavigate } from "react-router-dom";
import Alert from "@mui/material/Alert";

const initialState = {
  email: "",
  password: "",
};

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

export const LoginUser = () => {
  const [dataLogin, setDataLogin] = useState(initialState);
  const [isLoading, setIsLoading] = useState(false);
  const [errorLogin, setErrorLogin] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorLogin("");

    setDataLogin((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const response = await axios.post(
        "http://localhost:8000/api/loginUser",
        dataLogin
      );
      console.log("Respuesta del servido", response.data);
      localStorage.setItem("email", response.data.user.email);
      setDataLogin(initialState);

      await wait(1500);
      setIsLoading(false);

      await wait(1000);
      navigate("/");
    } catch (error) {
      setIsLoading(false);
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setErrorLogin(error.response.data.message);
      } else {
        setErrorLogin("Error al iniciar Sesion");
      }
    }
  };

  return (
    <div className="container1">
      {isLoading && (
        <div className="loading-overlay1">
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress />
            <div className="loading-text1">Iniciando sesion...</div>
          </Box>
        </div>
      )}
      <h1>Login</h1>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "39ch" } }}
        noValidate
        autoComplete="off"
        className="form1"
        onSubmit={handleSubmit}
      >
        <TextField
          id="input-email"
          label="email"
          variant="outlined"
          type="email"
          className="input-box1"
          onChange={handleChange}
          value={dataLogin.email}
          name="email"
        />
        <TextField
          id="input-password"
          label="password"
          variant="outlined"
          type="password"
          className="input-box1"
          onChange={handleChange}
          value={dataLogin.password}
          name="password"
        />
        <div style={{ margin: "0" }}>
          {errorLogin && (
            <Alert severity="error" className="error-alert-enter">
              {errorLogin}
            </Alert>
          )}
          <Stack direction="row" spacing={2}>
            <Button variant="contained" className="buttom-space1" type="submit">
              Login
            </Button>
          </Stack>
        </div>
      </Box>
      <Link to="/">
        <Button className="back-button" style={{ marginTop: "10px" }}>
          Volver
        </Button>
      </Link>
    </div>
  );
};
