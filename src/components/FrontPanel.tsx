import Container from "./containers/Container";
import Titlecard from "./Titlecard";

function AboutUs() {
  return (
    <>
      <div>
        <Container>
          <h1 className="sectionTitle">About Us</h1>
          <h2 className="sectionSubtitle">
            The only pest service you will need.
          </h2>
          <p className="sectionContent">
            Choosing the right pest control company matters. As a local business
            based in the Inland Empire, we understand the needs of our community
            and take pride in serving our neighbors with reliable, trustworthy
            service. Our team brings deep knowledge and expertise backed by
            years of hands-on experience, and we approach every job with a
            strong work ethic and commitment to doing things right. When you
            call us, you can count on friendly professionals who show up on
            time, deliver effective results, and put your peace of mind first.
          </p>
          <h2 className="sectionSubtitle">Areas of Service.</h2>
          <p className="sectionContent">
            Serving residential and commercial customers across San Bernardino
            County, Riverside County, and Los Angeles County.
          </p>
        </Container>
      </div>
    </>
  );
}

function PestServices() {
  return (
    <>
      <div>
        <Container>
          <h1 className="sectionTitle">Pest Control Services</h1>
          <h2 className="sectionSubtitle">
            Looking for a trusted pest control service?
          </h2>
          <p className="sectionContent">
            With over 15 years of hands-on experience, we provide fast,
            effective, and reliable pest control services for homes and
            businesses across the Inland Empire. Whether it's cockroaches, ants,
            rats, wasps, bedbugs, fleas, spiders, or other pests, we know how to
            eliminate the problem and keep it from coming back. Our goal is
            simple: protect your property and give you peace of mind.
          </p>
        </Container>
      </div>
    </>
  );
}

function TermiteServices() {
  return (
    <>
      <div>
        <Container>
          <h1 className="sectionTitle">Termite Services</h1>
          <h2 className="sectionSubtitle">
            The answer to all your termite-related services.
          </h2>
          <p className="sectionContent">
            We provide expert termite inspections and treatments for both
            residential and commercial properties. Whether you’re dealing with
            an active infestation or need a thorough inspection for peace of
            mind, our proven methods protect your investment from costly
            structural damage. With years of experience, we identify the problem
            quickly and deliver safe, effective solutions that last.
          </p>
        </Container>
      </div>
    </>
  );
}

function ContactUs() {
  return (
    <>
      <div>
        <Container>
          <h1 className="sectionTitle">Contact Us</h1>
          <h2 className="sectionSubtitle">We are only a phone call away.</h2>
          <p className="sectionContent">
            We are located in Highland, California. We are happy to receive your
            calls anytime, and will try out best to answer your questions.
            Whether you need immediate pest control services or simply want
            advice on prevention, we are here to help. You can reach us by
            phone, email, or by filling out the contact form below. We look
            forward to serving you and keeping your home or business pest-free.
          </p>
          <h2 className="sectionSubtitle">Customer Reviews.</h2>
          <p className="sectionContent">
            "We couldn't be happier with the pest control services we received.
            ProShield came in and handled our concerns quickly and
            professionally. You can tell the owner has years of experience—he
            explained everything clearly, answered all our questions, and made
            sure we felt comfortable with the process. What impressed me most
            was his honesty and dedication. He truly cares about his customers,
            and it shows in the quality of his work. Highly recommended!"
          </p>
        </Container>
      </div>
    </>
  );
}

function FrontPanel() {
  return (
    <>
      <div className="frontpanel">
        <div className="flex flex-col pt-80 space-y-12">
          <Titlecard />
          <AboutUs />
          <PestServices />
          <TermiteServices />
          <ContactUs />
        </div>
      </div>
    </>
  );
}

export default FrontPanel;
