import { useState } from "react";
import C5Mapa from "./components/C5Mapa";
import Preloader from "./components/Preloader";
import Login from "./components/Login";

// Flujo: "login" → "loading" → "ready"
function App() {
  const [phase, setPhase] = useState("login");

  return (
    <>
      {phase === "login"   && <Login     onLogin={()      => setPhase("loading")} />}
      {phase === "loading" && <Preloader onComplete={() => setPhase("ready")}    />}
      {phase === "ready"   && <C5Mapa />}
    </>
  );
}

export default App;
