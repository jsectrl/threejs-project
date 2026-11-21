import { useEffect, useRef } from "react";
import Experience from "../experience/Experience";

function BackPanel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const experience = new Experience(canvasRef.current);

    return () => {
      experience.destroy();
    };
  }, []);
  return (
    <>
      <canvas ref={canvasRef} className="mainCanvas"></canvas>
    </>
  );
}

export default BackPanel;
