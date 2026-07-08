import { useState } from "react";
import BackPanel from "./components/BackPanel";
import FrontPanel from "./components/FrontPanel";
import "./styles.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <FrontPanel />
      <BackPanel />
    </>
  );
}

export default App;
