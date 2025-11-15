import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MenuProvider } from "./context/MenuContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ManageMenu from "./pages/ManageMenu";
import About from "./pages/About";
import Contact from "./pages/Contact";
import "./index.css";
import "bootstrap/dist/css/bootstrap.min.css"; 

function App() {
  return (
    <BrowserRouter>
      <MenuProvider>
        <div className="d-flex flex-column min-vh-100">
          <Navbar />
          <div className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/ManageMenu" element={<ManageMenu />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/About" element={<About/>} />
            </Routes>
          </div>
          <Footer /> 
        </div>
      </MenuProvider>
    </BrowserRouter>
  );
}

export default App;
