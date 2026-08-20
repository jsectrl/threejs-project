export default function SectionTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  return (
    <>
      <div className="sectionTitleBox">
        <h1 className="bannerTitle">{title}</h1>
        <h2 className="bannerSubtitle">{subtitle}</h2>
      </div>
    </>
  );
}
