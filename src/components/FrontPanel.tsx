import Container from "./containers/Container";
import Titlecard from "./Titlecard";

function FrontPanel() {
  return (
    <>
      <div className="frontpanel">
        <div className="flex flex-col pt-80 space-y-12">
          <Titlecard />
          <Container title="About Us" />
          <Container title="Pest Control" />
          <Container title="Termite Services" />
          <Container title="Contact Us" />
        </div>
      </div>
    </>
  );
}

export default FrontPanel;
