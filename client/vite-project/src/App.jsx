import { useState } from "react";
import "./App.css";
import { Homep } from "./pages/Homep";
import { LoginUser } from "./pages/LoginUser";
import { RegisterUser } from "./pages/RegisterUser";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  const [isLoading, setIsLoading] = useState(false);
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homep />} />
          <Route
            path="/registerUser"
            element={
              <RegisterUser isLoading={isLoading} setIsLoading={setIsLoading} />
            }
          />
          <Route path="/loginUser" element={<LoginUser />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
