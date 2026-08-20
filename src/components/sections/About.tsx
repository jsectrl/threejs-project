import Section from "../containers/Section";
import SectionTitle from "../containers/SectionTitle";

export default function About() {
  return (
    <>
      <Section id="about">
        <div className="innerSection">
          <SectionTitle
            title="About Us"
            subtitle="The Only Pest Service You Will Need"
          />
          <div className="innerColumns">
            <div className="column">
              <div className="contentBox">
                <p className="contentText">
                  Choosing the right pest control company matters. As a local
                  business based in the Inland Empire, we understand the needs
                  of our community and take pride in serving our neighbors with
                  reliable, trustworthy service.
                </p>
              </div>
              <div className="protectBanner">
                <h1 className="protectText">Protect</h1>
                <h1 className="protectText">Your</h1>
                <h1 className="protectText">Home</h1>
              </div>
              <div className="contentBox">
                <p className="contentText">
                  Our team brings deep knowledge and expertise backed by years
                  of hands-on experience, and we approach every job with a
                  strong work ethic and commitment to doing things right. When
                  you call us, you can count on friendly professionals who show
                  up on time, deliver effective results, and put your peace of
                  mind first.
                </p>
              </div>
            </div>
            <div className="column">
              <div className="serviceAreas">
                <h2 className="serviceAreasLabel">Areas of Service</h2>
                <div className="imageBox">
                  <img src="/images/service_areas.png" alt="Service Ares" />
                </div>
                <div className="contentBox">
                  <p className="contentText">
                    Serving residential and commercial customers across San
                    Bernardino County, Riverside County, and Los Angeles County.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
