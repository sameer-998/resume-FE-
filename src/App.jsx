import {  Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import Resumeje from "./pages/Resumeje";
import History from "./pages/History";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Forms from "./pages/Forms";



function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resumeje" element={<Resumeje />} />
        <Route path="/form" element={<Forms/>} />
        <Route path="/history" element={<History />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
