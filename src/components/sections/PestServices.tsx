import Container from "../containers/Container";
import Icon from "../containers/icon";
import Rat from "../../assets/icons/rat.svg";
import Ant from "../../assets/icons/ant.svg";
import Flea from "../../assets/icons/flea.svg";
import Bedbug from "../../assets/icons/bedbug.svg";
import Moth from "../../assets/icons/moth.svg";
import Spider from "../../assets/icons/spider.svg";
import Roach from "../../assets/icons/roach.svg";
import Wasp from "../../assets/icons/wasp.svg";

function PestPanel() {
  return (
    <>
      <div className="grid grid-cols-4 gap-4 px-20 py-8 justify-items-center">
        <Icon label="Ants">
          <Ant className="fill-red-400 w-full h-full" />
        </Icon>
        <Icon label="Rodents">
          <Rat className="fill-red-400 w-full h-full" />
        </Icon>
        <Icon label="Spiders">
          <Spider className="fill-red-400 w-full h-full" />
        </Icon>
        <Icon label="Fleas">
          <Flea className="fill-red-400 w-full h-full" />
        </Icon>
        <Icon label="Moths">
          <Moth className="fill-red-400 w-full h-full" />
        </Icon>
        <Icon label="Bedbugs">
          <Bedbug className="fill-red-400 w-full h-full" />
        </Icon>
        <Icon label="Roaches">
          <Roach className="fill-red-400 w-full h-full" />
        </Icon>
        <Icon label="Wasps">
          <Wasp className="fill-red-400  w-full h-full" />
        </Icon>
      </div>
    </>
  );
}
export default function PestServices() {
  return (
    <>
      <Container>
        <div className="innerContainerSingle">
          <div className="topSection">
            <h1 className="sectionTitle">Pest Control Services</h1>
          </div>
          <div className="h-4/5 flex flex-col justify-around">
            <h2 className="sectionSubtitle">
              Looking for a trusted pest control service?
            </h2>
            <p className="sectionContent">
              With over 15 years of hands-on experience, we provide fast,
              effective, and reliable pest control services for homes and
              businesses across the Inland Empire. Whether it's cockroaches,
              ants, rats, wasps, bedbugs, fleas, spiders, or other pests, we
              know how to eliminate the problem and keep it from coming back.
              Our goal is simple: protect your property and give you peace of
              mind.
            </p>
            <PestPanel />
          </div>
        </div>
      </Container>
    </>
  );
}
