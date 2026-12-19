import React from "react";
import {
  AbsoluteFill,
  Composition,
  Img,
  registerRoot,
  staticFile,
  useCurrentFrame,
} from "remotion";
const ease = (x) => 1 - (1 - Math.min(1, Math.max(0, x))) ** 3;
const center = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
function Aureus() {
  const t = useCurrentFrame() / 24,
    i = Math.min(2, Math.floor(t / 5)),
    d = t % 5,
    e = ease(d / 1.6);
  const size = [1470 - 85 * d, 720 + 13 * d, 630 - 10 * d][i];
  return (
    <AbsoluteFill
      style={{
        background: "#0f0806",
        color: "#fae5c0",
        fontFamily: "Liberation Serif",
      }}
    >
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at " +
            (56 + 16 * Math.cos(t * 0.55)) +
            "% 65%,#ce813a 0%,#632a10 26%,#1e0d07 58%,#0b0706 93%)",
        }}
      >
        {Array.from({ length: 75 }, (_, j) => (
          <i
            key={j}
            style={{
              position: "absolute",
              width: 1 + (j % 4),
              height: 1 + (j % 4),
              background: "#ffdb90",
              borderRadius: "50%",
              opacity: 0.25 + 0.21 * Math.sin(j + t),
              left: (j * 317 + 10 * t) % 1280,
              top: 720 - ((j * 173 + t * (8 + (j % 22))) % 720),
            }}
          />
        ))}
        <div
          style={{
            position: "absolute",
            left: [1050, 875, 640][i] - size * 0.666,
            top: [412, 365, 307][i] - size / 2,
            width: size * 1.333,
            height: size,
            transform: "rotate(" + [12 - t * 3, -6 + 1.2 * d, 0][i] + "deg)",
            filter: "drop-shadow(12px 27px 29px #160600aa)",
          }}
        >
          <Img style={{ width: "100%" }} src={staticFile("aureus.webp")} />
        </div>
        <div
          style={{
            position: "absolute",
            top: i === 2 ? 564 : 268 + 24 * (1 - e),
            left: i === 2 ? 0 : 88,
            width: i === 2 ? 1280 : 600,
            textAlign: i === 2 ? "center" : "left",
            opacity: e,
          }}
        >
          <div
            style={{
              font: "17px sans-serif",
              letterSpacing: 7,
              color: "#fac47c",
            }}
          >
            {["N° 01    /    EAU DE PARFUM", "THE HEART NOTES", ""][i]}
          </div>
          <div
            style={{
              fontSize: i === 2 ? 72 : 84,
              letterSpacing: i === 2 ? 18 : 0,
              lineHeight: 1.04,
              marginTop: 14,
            }}
          >
            {["The last light.", "Amber. Cedar.", "AUREUS"][i]}
          </div>
          <div
            style={{
              fontSize: i === 2 ? 22 : 32,
              fontStyle: "italic",
              marginTop: 10,
            }}
          >
            {
              [
                "A trace of bergamot.",
                "Warmth that stays with you.",
                "Eau de parfum    ·    50 ml",
              ][i]
            }
          </div>
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "#090403",
          opacity: 1 - Math.min(ease(d / 0.6), ease((5 - d) / 0.55)),
        }}
      />
    </AbsoluteFill>
  );
}
const steps = [
  [
    "Meet Nexus",
    "From a full inbox to a clear plan.",
    "What needs my attention?",
  ],
  [
    "Collect",
    "Bring your work into one place.",
    "Connect mail, notes and tasks",
  ],
  ["Ask", "Find the details that matter.", "Which tasks block our launch?"],
  [
    "Review",
    "Check each answer at the source.",
    "Two decisions need your input",
  ],
  ["Assign", "Turn decisions into action.", "Send the plan to your team"],
  ["Nexus", "Start tomorrow with a plan.", "A quieter way to work."],
];
function Nexus() {
  const t = useCurrentFrame() / 24,
    i = Math.floor(t / 5),
    d = t % 5,
    e = ease(d / 1.1);
  const lists = [
    ["12 messages", "3 meeting notes", "7 open tasks"],
    ["Studio mail", "Launch notes", "Project board"],
    ["Reading 12 messages", "Comparing deadlines", "Grouping blockers"],
    [
      "Approve final artwork  ↗",
      "Confirm release date  ↗",
      "Source   /   Launch notes",
    ],
    ["Artwork     →     Riya", "Release     →     Dev", "✓  Team brief ready"],
    ["✓  Inbox reviewed", "✓  Owners assigned", "✓  Ready to launch"],
  ];
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 80% 40%,#4835c6,#151243 49%,#080821 90%)",
        fontFamily: "Liberation Sans",
        color: "white",
      }}
    >
      {Array.from({ length: 18 }, (_, j) => (
        <div
          key={j}
          style={{
            position: "absolute",
            left: 685,
            top: 66,
            width: 515,
            height: 570,
            border: "2px solid #ad99ff52",
            borderRadius: "46%",
            transform:
              "rotate(" +
              (j * 6 + t * 9) +
              "deg) scaleX(" +
              (0.65 + j * 0.04) +
              ")",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 72,
          fontSize: 25,
          letterSpacing: 6,
        }}
      >
        ✳ NEXUS
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 272 + 28 * (1 - e),
          opacity: e,
        }}
      >
        <strong style={{ fontSize: 82, letterSpacing: -4 }}>
          {steps[i][0]}
        </strong>
        <div style={{ fontSize: 30, color: "#d3cdff", marginTop: 20 }}>
          {steps[i][1]}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 170 - 10 * Math.sin(t),
          left: 667 + 80 * (1 - e),
          opacity: e,
          width: 516,
          padding: 28,
          borderRadius: 29,
          background: "#131137ee",
          border: "2px solid #9989ff",
          boxShadow: "0 30px 75px #03032188",
        }}
      >
        <div style={{ fontSize: 26, margin: "9px 0 23px" }}>{steps[i][2]}</div>
        {lists[i].map((line, k) => {
          const a = ease((d - 0.55 - k * 0.48) / 0.85);
          return (
            <div
              key={k}
              style={{
                ...center,
                justifyContent: "flex-start",
                gap: 20,
                fontSize: 23,
                background: "#302a60",
                padding: 22,
                borderRadius: 16,
                marginBottom: 13,
                transform: "translateY(" + (1 - a) * 18 + "px)",
                opacity: a,
              }}
            >
              <span style={{ color: "#aaffeb" }}>◇</span>
              {line}
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 68,
          left: 80,
          fontSize: 18,
          letterSpacing: 4,
          color: "#b4aeef",
        }}
      >
        0{i + 1} / 06
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          height: 6,
          background: "#9a8bff",
          width: (t / 30) * 1280,
        }}
      />
    </AbsoluteFill>
  );
}
registerRoot(() => (
  <>
    {[Aureus, Nexus].map((component, i) => (
      <Composition
        key={i}
        component={component}
        id={i ? "Nexus" : "Aureus"}
        durationInFrames={i ? 720 : 360}
        width={1280}
        height={720}
        fps={24}
      />
    ))}
  </>
));
