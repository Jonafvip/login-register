import { useEffect, useState } from "react";
import { Header } from "../components/Header";
import { useNavigate } from "react-router-dom";

const wait = (ms) => new Promise((res) => setTimeout(res, ms));

export const Homep = () => {
  const [email, setEmail] = useState(() => localStorage.getItem("email"));
  const [showWelcome, setshowWelcome] = useState(
    !!localStorage.getItem("email")
  );
  const [isExisting, setIsExisting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = async () => {
      if (email) {
        await wait(1000);
        setIsExisting(true);

        await wait(1500);
        setshowWelcome(false);
      }
    };
    timer();
  }, [email]);

  const handleLogout = () => {
    localStorage.removeItem("email");
    setEmail(null);
    navigate("/");
  };
  return (
    <Header
      handleLogout={handleLogout}
      email={email}
      showWelcome={showWelcome}
    />
  );
};
