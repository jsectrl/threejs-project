import Container from "../containers/Container";

export default function Contact() {
  return (
    <>
      <Container>
        <div className="innerContainerDouble">
          <div className="w-1/2 h-full flex flex-col">
            <div className="topSection">
              <h1 className="sectionTitle">Contact Us</h1>
            </div>
            <div className="flex flex-col h-4/5 justify-around">
              <div>
                <h2 className="sectionSubtitle">
                  We are only a phone call away.
                </h2>
                <p className="sectionContent ">Form</p>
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
                <h2 className="sectionSubtitle">Customer Reviews.</h2>
                <div className="review">
                  <p className="sectionContent">
                    "We couldn't be happier with the pest control services we
                    received. ProShield came in and handled our concerns quickly
                    and professionally. You can tell the owner has years of
                    experience—he explained everything clearly, answered all our
                    questions, and made sure we felt comfortable with the
                    process. What impressed me most was his honesty and
                    dedication. He truly cares about his customers, and it shows
                    in the quality of his work. Highly recommended!"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
      x
    </>
  );
}
