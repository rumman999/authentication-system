import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";

import  Login from './pages/Login'
import  Signup from './pages/Signup'
import  MembersOnly from './pages/MembersOnly'
import Home from './pages/Home'
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/member" element={<MembersOnly />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
