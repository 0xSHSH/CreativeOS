export const kinds = [
  "Video",
  "3D",
  "Motion",
  "Website",
  "Game",
  "Design",
  "Audio",
];
export const accents = ["#afa0ff", "#ff805a", "#7edec2", "#f3be69", "#76baff"];
export const esc = (s) =>
  s
    .toWellFormed()
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
export function createProject(brief, kind, id) {
  if (typeof brief !== "string" || !brief.trim() || brief.length > 2000)
    throw Error("Invalid brief");
  if (!kinds.includes(kind)) throw Error("Invalid kind");
  const words = brief.trim().split(/\s+/),
    title = (
      brief.match(/["“]([^"”]+)["”]/)?.[1] || words.slice(0, 5).join(" ")
    ).slice(0, 42);
  const color =
    brief.match(/#[a-f\d]{6}\b/i)?.[0] ||
    accents[
      Math.max(
        0,
        ["purple", "orange", "green", "gold", "blue"].findIndex((x) =>
          brief.toLowerCase().includes(x),
        ),
      )
    ];
  const duration = Math.max(
    3,
    Math.min(30, Number(brief.match(/(\d+)\s*(?:s\b|second)/i)?.[1] || 15)),
  );
  const scenes = [
    title,
    words.slice(5, 12).join(" ").slice(0, 60) || "Discover the details",
    "Explore " + title,
  ];
  return {
    id,
    brief: brief.trim(),
    kind,
    title,
    color,
    duration,
    scenes,
    tempo: 100,
    created: new Date().toISOString(),
  };
}
export function validate(p) {
  if (
    !p ||
    typeof p.id !== "string" ||
    !/^[a-zA-Z0-9-]{1,50}$/.test(p.id) ||
    !kinds.includes(p.kind)
  )
    throw Error("Project type or ID");
  for (const [s, n] of [
    [p.title, 42],
    [p.brief, 2000],
    [p.created, 40],
  ])
    if (typeof s !== "string" || !s.trim() || s.length > n)
      throw Error("Missing or long text");
  if (
    !Array.isArray(p.scenes) ||
    p.scenes.length !== 3 ||
    p.scenes.some((x) => typeof x !== "string" || !x.trim() || x.length > 60)
  )
    throw Error("Three captions required");
  if (
    typeof p.color !== "string" ||
    !/^#[0-9a-f]{6}$/i.test(p.color) ||
    ![p.duration, p.tempo].every(Number.isInteger) ||
    p.duration < 3 ||
    p.duration > 30 ||
    p.tempo < 60 ||
    p.tempo > 180
  )
    throw Error("Check duration, color and tempo");
  const { id, brief, kind, title, color, duration, scenes, tempo, created } = p;
  return { id, brief, kind, title, color, duration, scenes, tempo, created };
}
export function parseWorkspace(input) {
  if (
    !Array.isArray(input.projects) ||
    input.projects.length > 30 ||
    !Array.isArray(input.history) ||
    input.history.length > 60 ||
    input.history.some((x) => typeof x !== "string" || x.length > 130)
  )
    throw Error("Workspace limits");
  const projects = input.projects.map(validate);
  if (new Set(projects.map((x) => x.id)).size !== projects.length)
    throw Error("Duplicate IDs");
  return { projects, history: input.history };
}
export function artwork(project, animate = false) {
  const { scenes, color, duration } = validate(project);
  const motion = animate
    ? '<animateTransform attributeName="transform" type="rotate" from="0 995 360" to="360 995 360" dur="' +
      duration +
      's" repeatCount="indefinite"/>'
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><rect width="1280" height="720" fill="#100e1c"/><g fill="none" stroke="${color}" stroke-width="3">${motion}${Array.from({ length: 44 }, (_, i) => `<ellipse cx="995" cy="360" rx="258" ry="${90 + i * 2}" transform="rotate(${i * 4} 995 360)" opacity="${0.22 + i / 60}"/>`).join("")}</g>${scenes.map((x, i) => `<text x="72" y="${285 + i * 86}" font-family="sans-serif" font-size="${Math.min(i ? 34 : 70, 600 / (0.77 * x.length))}" fill="${i === 1 ? color : "white"}">${esc(x)}</text>`).join("")}</svg>`;
}
export function website(project, game = false) {
  const { title, color, scenes, duration, tempo } = validate(project);
  return `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
 <style>[hidden]{display:none!important}body{margin:0;background:#100e1c;color:white;font:20px system-ui;display:grid;place-content:center;min-height:100vh;text-align:center;overflow-wrap:anywhere}main{padding:4vw;max-width:84vw}h1{font-size:clamp(22px,7vw,108px);letter-spacing:-.05em;margin:.4em 0}button,summary{cursor:pointer;background:${color};color:#101018;padding:14px 24px;border:0;border-radius:36px;font-weight:700;display:inline-block;max-width:80vw}i{display:inline-block;width:14vmin;height:14vmin;border:1.5vmin double ${color};transform:rotate(45deg);animation:spin 8s linear infinite}@keyframes spin{to{transform:rotate(405deg)}}@media(prefers-reduced-motion:reduce){i{animation:none}}#target{position:fixed;width:55px;height:55px;padding:0}</style>
 <main><i></i><h1>${esc(scenes[0])}</h1><p>${esc(scenes[1])}</p>${
   game
     ? `<p>Hit the moving dot · ${duration} seconds</p><button id="start">Start game</button><p id="score" aria-live="polite"></p><button hidden id="target" aria-label="Hit dot">+</button><script>
 const by=id=>document.getElementById(id),hit=by('target'),start=by('start'),out=by('score')
 function move(){hit.style.left=Math.random()*(innerWidth-60)+'px';hit.style.top=Math.random()*(innerHeight-60)+'px'}
 start.onclick=()=>{let left=${duration},points=0;start.hidden=true;hit.hidden=false;move()
 function show(){out.textContent=left+'s · '+points+' hits'}
 show();hit.onclick=()=>{points++;move();show()}
 const mover=setInterval(move,${Math.round(120000 / tempo)}),clock=setInterval(()=>{left--;show();if(!left){clearInterval(clock);clearInterval(mover);hit.hidden=true;start.hidden=false;start.textContent='Play again'}},1000)}
 </script>`
     : `<details><summary>Discover more</summary><p>${esc(scenes[2])}</p></details>`
 }</main></html>`;
}
