import Hexagon from "../../assets/icons/hexagon.svg";

export default function HexIcon({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <>
      <div className="termiteBox">
        <div className="termiteSvgBox">
          <Hexagon className="hexBox" />
          {children}
        </div>
        <h2 className="gridLabel py-4">{label}</h2>
      </div>
    </>
  );
}
