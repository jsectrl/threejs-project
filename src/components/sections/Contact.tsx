import Section from "../containers/Section";
import Banner from "../containers/Banner";

function InputField({
  id,
  type,
  label,
  placeholder,
}: {
  id: string;
  type: string;
  label: string;
  placeholder: string;
}) {
  return (
    <>
      <div className="formElement">
        <label className="formLabel" htmlFor={`${id}`}>
          {label}
        </label>
        <input
          type={`${type}`}
          name={`${id}`}
          id={`${id}`}
          placeholder={`${placeholder}`}
          className="formInput"
        />
      </div>
    </>
  );
}

function MessageField({
  id,
  label,
  placeholder,
}: {
  id: string;
  label: string;
  placeholder: string;
}) {
  return (
    <>
      <div className="formMessageElement">
        <label className="formLabel" htmlFor={`${id}`}>
          {label}
        </label>
        <textarea
          name={`${id}`}
          id={`${id}`}
          placeholder={`${placeholder}`}
          className="formInput"
        />
      </div>
    </>
  );
}

export default function Contact() {
  return (
    <>
      <Section id="contact-us">
        <div className="innerSection">
          <Banner title="Contact Us" subtitle="We are only a phone call away" />
          <div className="innerColumns">
            <div className="column">
              <h2 className="formTitle">Let's have a chat!</h2>
              <form className="contactForm" action="">
                <InputField
                  id="name"
                  type="text"
                  label="Name"
                  placeholder="Name"
                />
                <InputField
                  id="phone"
                  type="tel"
                  label="Phone Number"
                  placeholder="(000) 000-0000"
                />
                <InputField
                  id="email"
                  type="email"
                  label="Email"
                  placeholder="you@example.com"
                />
                <MessageField
                  label="Message"
                  id="message"
                  placeholder="Enter Message"
                />
                <button className="formButton" type="submit">
                  Submit
                </button>
              </form>
            </div>
            <div className="column">
              <div className="reviewBlock">
                <h2 className="reviewBlockTitle">We want to hear from you</h2>
                <div className="contentBox">
                  <p className="contentText">
                    We are proud to have a 100% customer satisfaction rate. Some
                    of our past clients have shared some words detailing their
                    experience working with us. We encourage you to take a look,
                    and if you are interested in asking us a question or just
                    reaching out, please fill out the form. We will contact you
                    as soon as possible.
                  </p>
                </div>
                <div className="flex gap-6">
                  <div className="review">
                    <p className="reviewText">
                      "We had a great experience working with this extermination
                      company. The team was professional, friendly, and easy to
                      communicate with from start to finish. The quality of the
                      service was excellent, and they took the time to make sure
                      everything was handled properly. Scheduling was simple,
                      and they were very accessible whenever we had questions. I
                      would definitely recommend them to anyone looking for
                      reliable, professional pest control services.""
                    </p>
                  </div>
                  <div className="review">
                    <p className="reviewText">
                      "Working with this company was a very positive experience.
                      They were punctual, knowledgeable, and provided
                      high-quality service. We really appreciated how easy it
                      was to get in touch with them and how quickly they
                      responded to our needs. The entire process was
                      straightforward and stress-free. I would highly recommend
                      this business to anyone looking for dependable and
                      effective extermination services."
                    </p>
                  </div>
                  <div className="review">
                    <p className="reviewText">
                      "We were very impressed with the service we received.
                      Everyone was professional, courteous, and clearly cared
                      about doing a great job. The quality of the work was
                      excellent, and communication was easy throughout the
                      entire process. They were accessible, responsive, and made
                      sure we were satisfied with the service. I would
                      absolutely recommend this company to anyone needing pest
                      control or extermination services."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
