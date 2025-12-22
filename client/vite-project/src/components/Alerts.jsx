import Alert from "@mui/material/Alert";
import CheckIcon from "@mui/icons-material/Check";

export const Alerts = () => {
  return (
    <Alert
      icon={<CheckIcon fontSize="inherit" />}
      severity="success"
      className="success-alert-enter"
      style={{ marginBottom: "5px" }}
    >
      Registro Completado
    </Alert>
  );
};
