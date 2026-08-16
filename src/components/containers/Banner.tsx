export default function Banner({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <div className="banner">
        <div className="bannerBit bg-ghost" />
        <div className="bannerBit bg-grey" />
        <div className="bannerBit bg-aqua" />
        <div className="bannerBit bg-beetle" />
        <div className="bannerBit bg-royal" />
        <div className="px-4 flex flex-col grow items-center">
          <h1 className="bannerTitle">{title}</h1>
          <h2 className="bannerSubtitle">{subtitle}</h2>
        </div>
        <div className="bannerBit bg-royal" />
        <div className="bannerBit bg-beetle" />
        <div className="bannerBit bg-aqua" />
        <div className="bannerBit bg-grey" />
        <div className="bannerBit bg-ghost" />
      </div>
    </>
  );
}
