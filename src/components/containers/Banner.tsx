import BottomMenu from "../containers/BottomMenu";

export default function Banner({}: {}) {
  return (
    <>
      <div className="menuOverlay">
        <div className="banner"></div>
        <BottomMenu />
      </div>
    </>
  );
}
