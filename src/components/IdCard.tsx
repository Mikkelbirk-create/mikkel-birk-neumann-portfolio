import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import portrait from "../assets/lanyard/portrait.jpg";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function IdCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  const setTilt = (x: number, y: number) => {
    cardRef.current?.style.setProperty("--rx", `${y}deg`);
    cardRef.current?.style.setProperty("--ry", `${x}deg`);
  };

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
    setTilt(x, y);
  };

  const keydown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setFlipped((current) => !current);
      return;
    }
    const direction = { ArrowLeft: [-4, 0], ArrowRight: [4, 0], ArrowUp: [0, 4], ArrowDown: [0, -4] }[event.key];
    if (!direction) return;
    event.preventDefault();
    setTilt(direction[0], direction[1]);
  };

  return (
    <div className="lanyard-wrap">
      <div className="lanyard-line" aria-hidden="true" />
      <div
        ref={cardRef}
        className="id-card"
        data-flipped={flipped}
        tabIndex={0}
        role="button"
        aria-pressed={flipped}
        aria-label="Interactive Mikkel Birk Neumann identity badge. Click or press Enter or Space to show the other side."
        onPointerMove={move}
        onPointerLeave={() => setTilt(0, 0)}
        onKeyDown={keydown}
        onBlur={() => setTilt(0, 0)}
        onClick={() => setFlipped((current) => !current)}
      >
        <div className="id-card-flipper">
          <div className="id-card-face id-card-face--front" aria-hidden={flipped}>
            <div className="id-card-top">
              <span>MBN / 01</span>
              <span className="id-status">Open to work</span>
            </div>
            <div className="id-portrait">
              <img src={portrait} alt="" />
            </div>
            <div>
              <p className="id-name">Mikkel Birk Neumann</p>
              <p className="id-role">Design &amp; Innovation Engineer</p>
            </div>
            <div className="id-card-bottom">
              <span>Product design</span>
              <span>Make · test · learn</span>
            </div>
          </div>
          <div className="id-card-face id-card-face--back" aria-hidden={!flipped}>
            <p className="id-back-label">How I work</p>
            <p className="id-back-title">Make uncertainty testable.</p>
            <ol className="id-back-steps">
              <li><span>01</span>Understand the system</li>
              <li><span>02</span>Model real conditions</li>
              <li><span>03</span>Prototype with intent</li>
              <li><span>04</span>Prove it in context</li>
            </ol>
            <div className="id-back-footer">
              <span>Mikkelbirkn1@gmail.com</span>
              <span>Design · Engineering · Prototyping</span>
            </div>
          </div>
        </div>
      </div>
      <span className="card-note" aria-hidden="true">move or click →</span>
    </div>
  );
}
