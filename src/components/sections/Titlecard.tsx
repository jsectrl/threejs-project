import Section from "../containers/Section";
import Insta from "../../assets/links/insta.svg";
import Meta from "../../assets/links/meta.svg";

function SocialLink({
  url,
  children,
}: {
  url: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="socialLink">
        <a href={url} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      </div>
    </>
  );
}

export default function Titlecard() {
  return (
    <>
      <Section id="home">
        <div className="titlecardContainer">
          <div className="flex flex-col">
            <div className="flex items-baseline hoverTitle">
              <h1 className="title">Proshield</h1>
              <h1 className="subtitle">Exterminating Inc.</h1>
            </div>
            <h3 className="motto">
              The Best Pest Service in the Inland Empire
            </h3>
            <div className="socialPanel">
              <SocialLink url="https://www.instagram.com/proshield_exterminating/#">
                <Insta className="h-full w-full stroke-scarlet socialLinkHover hover:drop-shadow-lg hover:drop-shadow-scarlet" />
              </SocialLink>
              <SocialLink url="https://www.facebook.com/profile.php?id=61579794534743&mibextid=wwXIfr">
                <Meta className="h-full w-full stroke-amber socialLinkHover hover:drop-shadow-lg hover:drop-shadow-amber" />
              </SocialLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
