import Hexagon from "../../assets/icons/hexagon.svg";

export default function Icon({
  children,
  label,
}: {
  children: React.ReactNode;
  label: string;
}) {
  return (
    <>
      <div className="svgBox">
        <div className="flex relative icon">
          <Hexagon className="absolute inset-0 w-full h-full" />
          {children}
        </div>
        <h2 className={`w-full icon-text text-center text-royal py-2`}>
          {label}
        </h2>
      </div>
    </>
  );
}
