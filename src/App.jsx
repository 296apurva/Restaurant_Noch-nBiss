import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import About from "./pages/About";
import Reservations from "./pages/Reservations";

function App() {
  const [page, setPage] = useState("home");

  return (
    <div className="min-h-screen bg-amber-50">

      <Navbar setPage={setPage} />

      {page === "home" && <Home />}
      {page === "menu" && <Menu />}
      {page === "about" && <About />}
      {page === "reservations" && <Reservations />}
    </div>
  );
}

export default App;
