import "./Header.css";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import { Link } from "react-router-dom";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";

export const Header = ({ handleLogout, email, showWelcome }) => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Login Page
          </Typography>
          {!email ? (
            <>
              <Link to="/loginUser" style={{ color: "#fff" }}>
                <Button color="inherit" className="header-button">
                  Login
                </Button>
              </Link>
              <Link to="/registerUser" style={{ color: "#fff" }}>
                <Button color="inherit" className="header-button">
                  Register
                </Button>
              </Link>
            </>
          ) : (
            <Stack spacing={2} direction="row">
              <Button
                variant="contained"
                className="logout-button"
                style={{ backgroundColor: "#e32c6cff", color: "#fff" }}
                onClick={handleLogout}
              >
                logout
              </Button>
            </Stack>
          )}
        </Toolbar>
      </AppBar>
      {showWelcome && (
        <>
          <Stack sx={{ width: "100%" }} spacing={2}>
            <Alert
              variant="filled"
              severity="success"
              className="welcome-alert-enter"
              style={{ margin: "0", borderRadius: "0" }}
            >
              Bienvenido!!
            </Alert>
          </Stack>
        </>
      )}
    </Box>
  );
};
