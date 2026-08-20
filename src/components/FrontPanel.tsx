import Titlecard from "./sections/Titlecard";
import About from "./sections/About";
import PestServices from "./sections/PestServices";
import TermiteServices from "./sections/TermiteServices";
import Contact from "./sections/Contact";
import Banner from "./containers/Banner";

function FrontPanel() {
  return (
    <>
      <div className="frontpanel">
        <Banner />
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
