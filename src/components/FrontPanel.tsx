import Titlecard from "./sections/Titlecard";
import About from "./sections/About";
import PestServices from "./sections/PestServices";
import TermiteServices from "./sections/TermiteServices";
import Contact from "./sections/Contact";

function FrontPanel() {
  return (
    <>
      <div className="frontpanel">
        <Titlecard />
        <About />
        <PestServices />
        <TermiteServices />
        <Contact />
      </div>
    </>
  );
}

export default FrontPanel;
