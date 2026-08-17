import Hexagon from "../../assets/icons/hexagon.svg";
import Aim from "../../assets/icons/aim.svg";

export default function AimIcon({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <>
      <div className="gridBox">
        <div className="svgBox">
          <div className="group">
            <Hexagon className="hexBox group-hover:fill-scarlet group-hover:rotate-90 group-hover:scale-50" />
            <Aim className="aimBox group-hover:fill-scarlet group-hover:rotate-90 group-hover:scale-50" />
          </div>
          {children}
        </div>
        <h2 className="gridLabel">{label}</h2>
      </div>
    </>
  );
}
