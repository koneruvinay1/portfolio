import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "../Components/Home";
import Footer from "../Footer/Footer";
import Contact from "../Contact/Contact";




const AppRoutes = () => {
  return (
    
      
      <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="Footer" element={<Footer/>} />
      <Route path="Footer" element={<Contact/>} />

      
      
     
    </Routes>
   
    
  );
};

export default AppRoutes;
