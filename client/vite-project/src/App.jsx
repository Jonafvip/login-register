import "./App.css";

import { Homep } from "./pages/Homep";
import { RegisterUser } from "./pages/RegisterUser";
import { BrowserRouter, Route, Routes } from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Homep />} />
          <Route path="/registerUser" element={<RegisterUser />} />
          <Route path="/loginUser" element={<loginUser />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
