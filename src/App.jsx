import React, { useEffect } from "react"
import { Routes, Route } from "react-router-dom"
import Home from "./Pages/Home"
import Projects from "./Pages/Projects"
import Agency from "./Pages/Agency"
import Header from "./Components/Common/NavBar/Header"
import Contact from "./Pages/Contact"
import Lenis from 'lenis'
import ScrollTheTop from "./Components/Common/ScrollTheTop"

function App() {

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <>
      <Header />
      <ScrollTheTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Projects" element={<Projects />} />
        <Route path="/Agency" element={<Agency />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </>
  )
}

export default App
