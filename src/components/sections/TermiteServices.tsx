import Section from "../containers/Section";
import HexIcon from "../containers/HexIcon";
import Banner from "../containers/Banner";
import Termite from "../../assets/icons/termite.svg";
import Residential from "../../assets/icons/residential.svg";
import Commercial from "../../assets/icons/commercial.svg";

function TermiteIcons() {
  return (
    <>
      <div className="termiteGrid">
        <HexIcon label="Termites">
          <Termite className="fill-termite smallIcon" />
        </HexIcon>
        <HexIcon label="Commercial">
          <Commercial className="fill-commercial smallIcon" />
        </HexIcon>
        <HexIcon label="Residential">
          <Residential className="fill-home smallIcon" />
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
          <Banner
            title="Termite Services"
            subtitle="and Customer Testimonials"
          />
          <div className="innerColumns">
            <div className="column">
              <div className="termiteBlock">
                <p className="sectionContent">
                  We provide expert termite inspections and treatments for both
                  residential and commercial properties. Whether you’re dealing
                  with an active infestation or need a thorough inspection for
                  peace of mind, our proven methods protect your investment from
                  costly structural damage. With years of experience, we
                  identify the problem quickly and deliver safe, effective
                  solutions that last.
                </p>
                <TermiteIcons />
              </div>
              <div className="testimonialBlock bg-white">kajdsfi</div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
