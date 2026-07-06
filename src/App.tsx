import { useState } from "react";
import BackPanel from "./components/BackPanel";
import FrontPanel from "./components/FrontPanel";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BackPanel />
    </>
  );
}

export default App;
