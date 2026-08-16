import Section from "../containers/Section";
import Banner from "../containers/Banner";
import Icon from "../containers/Icon";
import Rat from "../../assets/icons/rat.svg";
import Ant from "../../assets/icons/ant.svg";
import Flea from "../../assets/icons/flea.svg";
import Bedbug from "../../assets/icons/bedbug.svg";
import Moth from "../../assets/icons/moth.svg";
import Spider from "../../assets/icons/spider.svg";
import Roach from "../../assets/icons/roach.svg";
import Wasp from "../../assets/icons/wasp.svg";

function LeftPanel() {
  return (
    <>
      <div className="pestPanel">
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
      </div>
    </>
  );
}

function RightPanel() {
  return (
    <>
      <div className="pestPanel">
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
      <Section id="pest-services">
        <div className="innerSection">
          <Banner
            title="Pest Control"
            subtitle="Looking for a trusted service?"
          />
          <div className="innerColumns">
            <div className="column">
              <RightPanel />
            </div>
            <div className="column">
              <div className="contentBox">
                <p className="contentText">
                  With over 15 years of hands-on experience, we provide fast,
                  effective, and reliable pest control services for homes and
                  businesses across the Inland Empire. Whether it's cockroaches,
                  ants, rats, wasps, bedbugs, fleas, spiders, or other pests, we
                  know how to eliminate the problem and keep it from coming
                  back. Our goal is simple: protect your property and give you
                  peace of mind.
                </p>
              </div>
            </div>
            <div className="column">
              <LeftPanel />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
