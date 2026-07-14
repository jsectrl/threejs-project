import Container from "../containers/Container";

export default function About() {
  return (
    <>
      <Container>
        <div className="bg-red-500 w-full h-full">
          <div className="ribbon">
            <h1 className="sectionTitle">About Us</h1>
            <h2 className="sectionSubtitle">
              This is the only <br /> pest service you will ever <br /> need.
            </h2>
          </div>
          <div className="h-1/3">
            <p className="sectionContent">
              Choosing the right pest control company matters. As a local
              business based in the Inland Empire, we understand the needs of
              our community and take pride in serving our neighbors with
              reliable, trustworthy service. Our team brings deep knowledge and
              expertise backed by years of hands-on experience, and we approach
              every job with a strong work ethic and commitment to doing things
              right. When you call us, you can count on friendly professionals
              who show up on time, deliver effective results, and put your peace
              of mind first.
            </p>
          </div>
          <div className="h-1/3">
            <p className="sectionContent">
              Our team brings deep knowledge and expertise backed by years of
              hands-on experience, and we approach every job with a strong work
              ethic and commitment to doing things right. When you call us, you
              can count on friendly professionals who show up on time, deliver
              effective results, and put your peace of mind first.
            </p>
          </div>
        </div>
        <h2 className="sectionSubtitle">Areas of Service.</h2>
        <p className="sectionContent">
          Serving residential and commercial customers across San Bernardino
          County, Riverside County, and Los Angeles County.
        </p>
      </Container>
    </>
  );
}
