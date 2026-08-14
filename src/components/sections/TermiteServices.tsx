import Container from "../containers/Container";
import Icon from "../containers/icon";
import Termite from "../../assets/icons/termite.svg";
import Residential from "../../assets/icons/residential.svg";
import Commercial from "../../assets/icons/commercial.svg";

function TermiteIcons() {
  return (
    <>
      <div className="flex justify-around py-8">
        <Icon label="Residential">
          <Residential className="fill-home w-full h-full" />
        </Icon>
        <Icon label="Termites">
          <Termite className="fill-termite w-full h-full" />
        </Icon>
        <Icon label="Commercial">
          <Commercial className="fill-commercial w-full h-full" />
        </Icon>
      </div>
    </>
  );
}

export default function TermiteServices() {
  return (
    <>
      <Container>
        <div className="innerContainerSingle">
          <div className="topSection">
            <h1 className="sectionTitle">Termite Services</h1>
          </div>
          <div className="h-4/5 flex flex-col justify-around">
            <h2 className="sectionSubtitle">
              The answer to all your termite-related services.
            </h2>
            <p className="sectionContent">
              We provide expert termite inspections and treatments for both
              residential and commercial properties. Whether you’re dealing with
              an active infestation or need a thorough inspection for peace of
              mind, our proven methods protect your investment from costly
              structural damage. With years of experience, we identify the
              problem quickly and deliver safe, effective solutions that last.
            </p>
            <TermiteIcons />
          </div>
        </div>
      </Container>
    </>
  );
}
