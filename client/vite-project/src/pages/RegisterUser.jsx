import "./RegisterUser.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link } from "react-router-dom";

export const RegisterUser = () => {
  return (
    <div className="container">
      <form>
        <h1>Register</h1>
        <Box
          component="form"
          sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
          noValidate
          autoComplete="off"
        >
          <TextField
            id="outlined-basic"
            label="username"
            variant="outlined"
            type="text"
            className="input-box"
          />
          <TextField
            id="outlined-basic"
            label="email"
            variant="outlined"
            type="email"
            className="input-box"
          />
          <TextField
            id="outlined-basic"
            label="password"
            variant="outlined"
            type="password"
            className="input-box"
          />
        </Box>
        <Stack direction="row" spacing={2}>
          <Button variant="contained" className="buttom-space">
            Register
          </Button>
        </Stack>
        <Link to="/">
          <Button>Volver</Button>
        </Link>
      </form>
    </div>
  );
};
