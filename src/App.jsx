import { useState } from "react";
import "./App.css";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import SingleProduct from "./pages/SingleProduct";
import PNF from "./pages/PNF";
import Header from "./components/Header";
import Footer from "./components/Footer";
import './bootstrap.min (1).css'
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
    <Header/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/singleproduct/:id" element={<SingleProduct />} />
        <Route path="*" element={<PNF/>}/>
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
