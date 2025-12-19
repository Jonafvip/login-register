import "./LoginUser.css";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import { Link } from "react-router-dom";

export const LoginUser = () => {
  return (
    <div className="container1">
      <h1>Login</h1>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "25ch" } }}
        noValidate
        autoComplete="off"
        className="form1"
      >
        <TextField
          id="outlined-basic"
          label="email"
          variant="outlined"
          type="email"
          className="input-box1"
        />
        <TextField
          id="outlined-basic"
          label="password"
          variant="outlined"
          type="password"
          className="input-box1"
        />
        <Stack direction="row" spacing={2}>
          <Button variant="contained" className="buttom-space1">
            Login
          </Button>
        </Stack>
      </Box>
      <Link to="/">
        <Button style={{ marginTop: "10px" }}>Volver</Button>
      </Link>
    </div>
  );
};
