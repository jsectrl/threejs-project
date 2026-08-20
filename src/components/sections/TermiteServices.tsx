import Section from "../containers/Section";
import HexIcon from "../containers/HexIcon";
import SectionTitle from "../containers/SectionTitle";
import Termite from "../../assets/icons/termite.svg";
import Residential from "../../assets/icons/residential.svg";
import Commercial from "../../assets/icons/commercial.svg";

function TermiteIcons() {
  return (
    <>
      <div className="termitePanel">
        <HexIcon label="Termites">
          <Termite className="fill-termite smallIcon" />
        </HexIcon>
        <HexIcon label="Residential">
          <Residential className="fill-termite smallIcon" />
        </HexIcon>
        <HexIcon label="Commercial">
          <Commercial className="fill-commercial smallIcon" />
        </HexIcon>
      </div>
    </>
  );
}

export default function TermiteServices() {
  return (
    <>
      <Section id="termite-services">
        <div className="innerSection">
          <SectionTitle
            title="Termite Services"
            subtitle="Another Essential Service"
          />
          <div className="innerColumns">
            <div className="column">
              <TermiteIcons />
              <div className="contentBox">
                <p className="contentText">
                  We provide expert termite inspections and treatments for both
                  residential and commercial properties. Whether you’re dealing
                  with an active infestation or need a thorough inspection for
                  peace of mind, our proven methods protect your investment from
                  costly structural damage. With years of experience, we
                  identify the problem quickly and deliver safe, effective
                  solutions that last.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
