import { useState } from "react";
import BackPanel from "./components/BackPanel";
import FrontPanel from "./components/FrontPanel";
import "./styles.css";
window.addEventListener("scroll", () => {
  console.log("here");
});
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BackPanel />
      <FrontPanel />
    </>
  );
}

export default App;
