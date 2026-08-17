import Hexagon from "../../assets/icons/hexagon.svg";
import Aim from "../../assets/icons/aim.svg";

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
        <div className="svgBox">
          <Hexagon className="hexBox fill-amber" />
          {children}
        </div>
        <h2 className="gridLabel">{label}</h2>
      </div>
    </>
  );
}
