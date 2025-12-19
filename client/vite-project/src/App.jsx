import "./App.css";
import { Homep } from "./pages/Homep";
import { LoginUser } from "./pages/LoginUser";
import { RegisterUser } from "./pages/RegisterUser";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homep />} />
          <Route path="/registerUser" element={<RegisterUser />} />
          <Route path="/loginUser" element={<LoginUser />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
