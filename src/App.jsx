import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar"; 
import Dashboard from "./components/Dashboard"; 


function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard />} />
        {/* <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/members" element={<Members />} /> */}
      </Routes>
    </Router>
  );
}

export default App;
