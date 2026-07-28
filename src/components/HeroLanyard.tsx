import { lazy, Suspense, useEffect, useState } from "react";
import cardBack from "../assets/lanyard/card-back.png";
import cardFront from "../assets/lanyard/card-front.png";
import portrait from "../assets/lanyard/portrait.jpg";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { IdCard } from "./IdCard";

const Lanyard = lazy(() => import("./Lanyard"));

function canUseInteractiveLanyard() {
  const canvas = document.createElement("canvas");
  return Boolean(window.WebGLRenderingContext && canvas.getContext("webgl"));
}

export function HeroLanyard() {
  const reducedMotion = useReducedMotion();
  const [supported, setSupported] = useState(canUseInteractiveLanyard);

  useEffect(() => {
    const update = () => setSupported(canUseInteractiveLanyard());
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  if (reducedMotion || !supported) return <IdCard />;

  return (
    <div className="hero-lanyard-3d">
      <Suspense fallback={<IdCard />}>
        <Lanyard
          position={[0.35, 1.15, 16]}
          gravity={[0, -40, 0]}
          fov={20}
          frontImage={cardFront}
          backImage={cardBack}
          imageFit="cover"
          portraitImage={portrait}
          lanyardWidth={0.64}
        />
      </Suspense>
      <span className="lanyard-instruction" aria-hidden="true">drag or click the badge ↗</span>
    </div>
  );
}
