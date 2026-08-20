import Section from "../containers/Section";
import SectionTitle from "../containers/SectionTitle";
import Star from "../../assets/icons/star.svg";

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

function Stars() {
  return (
    <>
      <div className="starContainer">
        <div className="starbox">
          <Star className="h-full w-full" />
        </div>
        <div className="starbox">
          <Star className="h-full w-full" />
        </div>
        <div className="starbox">
          <Star className="h-full w-full" />
        </div>
        <div className="starbox">
          <Star className="h-full w-full" />
        </div>
        <div className="starbox">
          <Star className="h-full w-full" />
        </div>
      </div>
    </>
  );
}

export default function Contact() {
  return (
    <>
      <Section id="contact-us">
        <div className="innerSection">
          <SectionTitle
            title="Contact Us"
            subtitle="Hear What Others Are Saying"
          />
          <div className="innerColumns">
            <div className="formColumn">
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
            <div className="reviewColumn">
              <div className="contentBox">
                <p className="contentText text-md">
                  We are proud to have a 100% customer satisfaction rate. Some
                  of our past clients have shared some words detailing their
                  experience working with us. We encourage you to take a look,
                  and if you are interested in asking us a question or just
                  reaching out, please fill out the form. We will contact you as
                  soon as possible.
                </p>
              </div>
              <div className="reviewBlock">
                <div className="review">
                  <p className="reviewText">
                    "Great experience from start to finish. The service was
                    professional, high-quality, and easy to schedule. They were
                    responsive and reliable. I would definitely recommend them!"
                  </p>
                  <Stars />
                </div>
                <div className="review">
                  <p className="reviewText">
                    Excellent service and very professional team. They were easy
                    to reach, showed up on time, and did a great job. I highly
                    recommend them for anyone needing pest control.""
                  </p>
                  <Stars />
                </div>
                <div className="review">
                  <p className="reviewText">
                    "Very happy with the service! The team was friendly,
                    responsive, and delivered great results. Everything was
                    simple and convenient. I would absolutely recommend them."
                  </p>
                  <Stars />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
