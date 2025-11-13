import React from 'react';
import { Route, Routes } from "react-router-dom";
import Login from './Login_Register/Login';
import Register from './Login_Register/Register';
import Home from './pages/Home'; 


function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}

export default App;
