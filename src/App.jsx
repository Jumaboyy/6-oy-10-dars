import React from "react";
import "./i18n";
import Header from "./components/Header/Header";
import Home from "./components/Hero/Hero";
import Footer from "./components/Footer/Footer";
import Section from "./components/Section/Section";

function App() {
  return (
    <>
      <Header />
      <Home />
      <Section />
      <Footer />
    </>
  );
}

export default App;