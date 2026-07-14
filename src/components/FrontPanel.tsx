import Titlecard from "./Titlecard";
import About from "./sections/About";
import PestServices from "./sections/PestServices";
import TermiteServices from "./sections/TermiteServices";
import Contact from "./sections/Contact";

function FrontPanel() {
  return (
    <>
      <div className="frontpanel">
        <div className="flex flex-col h-screen bg-black scrollbar-none overflow-y-scroll snap-y snap-mandatory">
          <Titlecard />
          <About />
          <PestServices />
          <TermiteServices />
          <Contact />
        </div>
      </div>
    </>
  );
}

export default FrontPanel;
