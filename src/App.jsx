import React from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Incubator from "./pages/Incubator";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/incubator" element={<Incubator />} />
      </Routes>
      <Footer />
    </>
  );
};

export default App;
