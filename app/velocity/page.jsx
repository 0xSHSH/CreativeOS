"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
const Player = dynamic(() => import("../Player"), { ssr: false });
export default function Velocity() {
  const [color, setColor] = useState("#ff510e"),
    [spin, setSpin] = useState(true);
  return (
    <main className="showcase">
      <header>
        <strong>V / 01</strong>
        <a href="/">← CreativeOS</a>
      </header>
      <div>
        <small>PORTABLE STEREO SYSTEM</small>
        <h1>VELOCITY</h1>
        <p>Turn the dial. Take the room with you.</p>
      </div>
      <section>
        <Player color={color} rotate={spin} />
      </section>
      <footer>
        <div className="row">
          {Object.entries({
            Ember: "#ff510e",
            Moss: "#79a685",
            Ocean: "#4076df",
            Bone: "#efece4",
          }).map(([name, c]) => (
            <button
              title={name}
              aria-label={name}
              key={name}
              className="swatch"
              style={{
                background: c,
                outline: color === c ? "2px solid black" : "none",
              }}
              onClick={() => setColor(c)}
            />
          ))}
        </div>
        <button onClick={() => setSpin(!spin)}>
          {spin ? "Pause spin" : "Resume spin"}
        </button>
        <a download href="/velocity.glb">
          Original GLB ↓
        </a>
      </footer>
      <p>Drag to orbit · Pinch or scroll to zoom</p>
    </main>
  );
}
