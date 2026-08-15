import Section from "../containers/Section";

export default function About() {
  return (
    <>
      <Section id="about">
        <div className="innerContainerDouble">
          <div className="w-1/2 h-full flex flex-col">
            <div className="topSection">
              <h1 className="sectionTitle">About Us</h1>
            </div>
            <div className="flex flex-col h-4/5 justify-around">
              <div>
                <p className="sectionContent ">
                  Choosing the right pest control company matters. As a local
                  business based in the Inland Empire, we understand the needs
                  of our community and take pride in serving our neighbors with
                  reliable, trustworthy service. Our team brings deep knowledge
                  and expertise backed by years of hands-on experience, and we
                  approach every job with a strong work ethic and commitment to
                  doing things right. When you call us, you can count on
                  friendly professionals who show up on time, deliver effective
                  results, and put your peace of mind first.
                </p>
              </div>
              <div>
                <p className="sectionContent">
                  Our team brings deep knowledge and expertise backed by years
                  of hands-on experience, and we approach every job with a
                  strong work ethic and commitment to doing things right. When
                  you call us, you can count on friendly professionals who show
                  up on time, deliver effective results, and put your peace of
                  mind first.
                </p>
              </div>
            </div>
          </div>
          <div className="w-1/2">
            <div className="topSection">
              <h2 className="sectionSubtitle">
                This is the only pest service you will ever need.
              </h2>
            </div>
            <div className="bottomSection">
              <div>
                <h2 className="sectionSubtitle">Areas of Service.</h2>
                <p className="sectionContent">
                  Serving residential and commercial customers across San
                  Bernardino County, Riverside County, and Los Angeles County.
                </p>
              </div>
              <div className="w-100 h-100 bg-white"></div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
