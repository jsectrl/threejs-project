import Section from "../containers/Section";
import SectionTitle from "../containers/SectionTitle";
import AimIcon from "../containers/AimIcon";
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
        <AimIcon label="Ants">
          <Ant className="pestSvg fill-plum" />
        </AimIcon>
        <AimIcon label="Rodents">
          <Rat className="pestSvg fill-rat" />
        </AimIcon>
        <AimIcon label="Spiders">
          <Spider className="pestSvg fill-spider" />
        </AimIcon>
        <AimIcon label="Fleas">
          <Flea className="pestSvg fill-flea" />
        </AimIcon>
      </div>
    </>
  );
}

function RightPanel() {
  return (
    <>
      <div className="pestPanel">
        <AimIcon label="Moths">
          <Moth className="pestSvg fill-moth" />
        </AimIcon>
        <AimIcon label="Bedbugs">
          <Bedbug className="pestSvg fill-moss" />
        </AimIcon>
        <AimIcon label="Roaches">
          <Roach className="pestSvg fill-roach" />
        </AimIcon>
        <AimIcon label="Wasps">
          <Wasp className="pestSvg fill-wasp" />
        </AimIcon>
      </div>
    </>
  );
}

export default function PestServices() {
  return (
    <>
      <Section id="pest-services">
        <div className="innerSection">
          <SectionTitle
            title="Pest Services"
            subtitle="We Take Care of Everything"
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
