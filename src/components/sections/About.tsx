import Section from "../containers/Section";

export default function About() {
  return (
    <>
      <Section id="about">
        <div className="innerSection">
          <div className="banner">
            <div className="bannerBit bg-ghost" />
            <div className="bannerBit bg-grey" />
            <div className="bannerBit bg-aqua" />
            <div className="bannerBit bg-beetle" />
            <div className="bannerBit bg-royal" />
            <div className="px-4 flex flex-col grow items-center">
              <h1 className="bannerTitle">About Us</h1>
              <h2 className="bannerSubtitle">
                The only pest service you will need
              </h2>
            </div>
            <div className="bannerBit bg-royal" />
            <div className="bannerBit bg-beetle" />
            <div className="bannerBit bg-aqua" />
            <div className="bannerBit bg-grey" />
            <div className="bannerBit bg-ghost" />
          </div>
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
                <div className="imageBox"></div>
                <p className="contentText">
                  Serving residential and commercial customers across San
                  Bernardino County, Riverside County, and Los Angeles County.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
