import { useState } from "react";

import Sidebar from "./Sidebar";
import Dashboard from "./DashBoard";
import Entregas from "./Entregas";
import Clasificador from "./Clasificador";
import Recompensas from "./Recompensas";
import Puntos from "./Puntos";
import PuntosReciclaje from "./PuntosReciclaje";
import Impacto from "./Impacto";
import Usuarios from "./Usuarios";

import "./global.css";

export default function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard": return <Dashboard />;
      case "entregas": return <Entregas />;
      case "clasificador": return <Clasificador />;
      case "recompensas": return <Recompensas />;
      case "puntos": return <Puntos />;
      case "puntos-reciclaje": return <PuntosReciclaje />;
      case "impacto": return <Impacto />;
      case "usuarios": return <Usuarios />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="main-content">
        {renderPage()}
      </main>
    </div>
  );
}