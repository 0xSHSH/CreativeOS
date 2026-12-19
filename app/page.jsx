"use client";
import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import {
  LayoutGrid,
  Folder,
  Layers,
  Box,
  Clapperboard,
  AudioLines,
  Gamepad2,
  Globe,
  PenTool,
  Orbit,
  History,
  Download,
  SlidersHorizontal,
  ChartNoAxesColumn,
  ArrowUpRight,
  ArrowRight,
  Play,
  Search,
  Plus,
  Menu,
  X,
  Sparkles,
  Cloud,
  ChevronDown,
  Check,
  Trash2,
} from "lucide-react";
import {
  artwork,
  createProject,
  kinds,
  validate,
  parseWorkspace,
  website,
} from "../lib/projects.mjs";
import { score } from "../lib/sound.mjs";
const Player = dynamic(() => import("./Player"), { ssr: false });
const icons = [Clapperboard, Box, Orbit, Globe, Gamepad2, PenTool, AudioLines];
const demos = [
  ["Aureus", "Perfume campaign", "00:15"],
  ["Nexus", "SaaS explainer", "00:30"],
  ["Velocity", "Interactive speaker", "3D"],
];
const menu = [
  ["Overview", LayoutGrid],
  ["Projects", Folder],
  ["Asset library", Layers],
  ["Export center", Download],
  ["History", History],
  ["Integrations", SlidersHorizontal],
  ["Usage", ChartNoAxesColumn],
];
const formats = ["json", "svg", "png", "wav", "html", "mp4"];
const service = "https://github.com/0xSHSH/CreativeOS";
function Artwork({ p }) {
  return (
    <img
      alt=""
      src={
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(artwork(p, p.kind === "Motion"))
      }
    />
  );
}
function AudioPreview({ p }) {
  const [url, set] = useState("");
  useEffect(() => {
    const u = URL.createObjectURL(
      new Blob([score(p.duration, 110, 60 / p.tempo)], { type: "audio/wav" }),
    );
    set(u);
    return () => URL.revokeObjectURL(u);
  }, [p.duration, p.tempo]);
  return <audio controls src={url} />;
}
function Preview({ p }) {
  if (p.kind === "3D") return <Player color={p.color} />;
  if (p.kind === "Game" || p.kind === "Website")
    return (
      <iframe
        title={p.kind + " preview"}
        sandbox="allow-scripts"
        srcDoc={website(p, p.kind === "Game")}
      />
    );
  if (p.kind === "Audio") return <AudioPreview p={p} />;
  return <Artwork p={p} />;
}
function Ribbon() {
  return (
    <svg className="ribbon" aria-hidden="true" viewBox="0 0 480 420">
      <defs>
        <linearGradient id="ink" x2="0.86" y2="0.55">
          <stop stopColor="#9dd9ff" />
          <stop offset=".36" stopColor="#516bff" />
          <stop offset=".78" stopColor="#2644e7" />
          <stop offset="1" stopColor="#142686" />
        </linearGradient>
      </defs>
      {Array.from({ length: 52 }, (_, i) => (
        <rect
          key={i}
          x="-121"
          y="-120"
          width="242"
          height="240"
          rx="40"
          fill="url(#ink)"
          stroke="#f4f6ff"
          strokeWidth="1.1"
          transform={
            "translate(" +
            (140 + i * 4.4) +
            " " +
            (273 - i * 2.5) +
            ") rotate(" +
            (i * 2.8 - 28) +
            ") scale(1 .74)"
          }
        />
      ))}
    </svg>
  );
}
function Cover({ index }) {
  return (
    <div className={"cover c" + index}>
      {index === 1 ? (
        <div className="nlogo">
          <span>✳</span> Nexus
        </div>
      ) : (
        <img alt="" src={index ? "/velocity.webp" : "/aureus.webp"} />
      )}
      <span className="tag">
        {index === 2 ? (
          <Box size={13} />
        ) : (
          <Play size={11} fill="currentColor" />
        )}
        {demos[index][2]}
      </span>
    </div>
  );
}
export default function Studio() {
  const [section, go] = useState("Overview"),
    [brief, type] = useState(""),
    [kind, choose] = useState("Video"),
    [search, filter] = useState("");
  const [open, toggle] = useState(false),
    [modal, show] = useState(null),
    [edit, set] = useState(null),
    [notice, tell] = useState("");
  const [data, update] = useState({ projects: [], history: [] }),
    [storage, status] = useState("Connecting"),
    [jobs, queue] = useState([]),
    [saving, busy] = useState(false);
  const rev = useRef(0),
    field = useRef(),
    lock = useRef(false),
    rendering = useRef(false),
    tasks = useRef([]),
    dialog = useRef(),
    stage = useRef();
  const { projects, history } = data;
  useEffect(() => {
    let live = true;
    async function load() {
      try {
        const r = await fetch("/api/workspace", { cache: "no-store" });
        if (!r.ok) throw Error();
        const { revision, payload } = await r.json();
        if (live) {
          update(parseWorkspace(payload));
          rev.current = revision;
          status("Neon connected");
        }
      } catch {
        if (!live) return;
        try {
          const local = localStorage.getItem("creative:v2");
          if (local) update(parseWorkspace(JSON.parse(local)));
          else {
            const legacy = JSON.parse(
              localStorage.getItem("creativeos-projects") || "[]",
            );
            update(
              parseWorkspace({
                projects: legacy
                  .slice(0, 30)
                  .map((x) => createProject(x.brief, x.kind, x.id)),
                history: [],
              }),
            );
          }
          status("Browser storage");
        } catch {
          status("Session only");
        }
      }
    }
    load();
    return () => {
      live = false;
    };
  }, []);
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      gsap.fromTo(
        stage.current,
        { opacity: 0.3, y: 6 },
        { opacity: 1, y: 0, duration: 0.26 },
      );
  }, [section]);
  useEffect(() => {
    if (modal !== null) dialog.current?.showModal();
  }, [modal]);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => tell(""), 5200);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  async function save(list, event) {
    if (lock.current || storage === "Connecting") return false;
    lock.current = true;
    busy(true);
    try {
      const next = parseWorkspace({
        projects: list,
        history: [new Date().toISOString() + " " + event, ...history].slice(
          0,
          60,
        ),
      });
      if (storage === "Neon connected") {
        const r = await fetch("/api/workspace", {
          method: "PUT",
          headers: { "Content-Type": "application/json", "x-studio": "1" },
          body: JSON.stringify({ ...next, revision: rev.current }),
        });
        if (!r.ok)
          throw Error(
            r.status === 409
              ? "Another tab saved changes. Reload before editing."
              : "Cloud save failed. Keep this tab open and retry.",
          );
        rev.current = (await r.json()).revision;
      } else if (storage === "Browser storage")
        localStorage.setItem("creative:v2", JSON.stringify(next));
      update(next);
      return true;
    } catch (e) {
      tell(e.message);
      return false;
    } finally {
      busy(false);
      lock.current = false;
    }
  }
  function nav(x) {
    go(x);
    toggle(false);
    filter("");
    window.scrollTo(0, 0);
  }
  function create(k = kind) {
    choose(k);
    nav("Overview");
    setTimeout(() => field.current?.focus(), 40);
  }
  function editor(p) {
    set(p);
    show("edit");
  }
  async function submit(e) {
    e.preventDefault();
    const p = createProject(brief, kind, crypto.randomUUID());
    if (await save([p, ...projects], "Created " + p.title)) {
      type("");
      editor(p);
    }
  }
  function enqueue(project, format) {
    try {
      validate(project);
    } catch (e) {
      tell(e.message);
      return;
    }
    if (tasks.current.length >= 4)
      return tell("Queue full. Wait for a render to finish.");
    if (
      format === "mp4" &&
      !confirm(
        "Render a three-caption motion graphic with a synthesized score? One export at a time, up to 30 seconds. Hosted limit of 10 attempts per UTC day across all users. No paid model calls.",
      )
    )
      return;
    const item = { project, format, id: crypto.randomUUID(), state: "Queued" };
    queue((old) => [item, ...old].slice(0, 50));
    tasks.current.push(item);
    drain();
  }
  async function drain() {
    if (rendering.current) return;
    rendering.current = true;
    while (tasks.current.length) {
      const job = tasks.current.shift();
      const mark = (patch) =>
        queue((old) =>
          old.map((x) => (x.id === job.id ? { ...x, ...patch } : x)),
        );
      mark({ state: "Rendering" });
      try {
        const r = await fetch("/api/export", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-studio": "1",
            "x-render": "approved",
          },
          body: JSON.stringify(job),
        });
        if (!r.ok)
          throw Error(
            r.headers.has("x-daily-limit")
              ? "Daily MP4 limit reached. Try tomorrow (UTC)."
              : r.status === 503
                ? "Encoder or quota storage unavailable. Try the other formats."
                : r.status === 429
                  ? "Wait 30 seconds between movies."
                  : "Export failed (" +
                    r.status +
                    "). Check the project and retry.",
          );
        const blob = await r.blob(),
          url = URL.createObjectURL(blob),
          a = document.createElement("a");
        a.href = url;
        a.download = job.project.id + "." + job.format;
        a.click();
        mark({ state: "Ready", url, bytes: blob.size });
        tell(job.format.toUpperCase() + " ready in Export center");
      } catch (e) {
        mark({ state: e.message });
        tell(e.message);
      }
    }
    rendering.current = false;
  }
  const query = search.toLowerCase(),
    visible = projects.filter((p) =>
      (p.title + " " + p.brief + " " + p.kind).toLowerCase().includes(query),
    );
  const StudioIcon = icons[kinds.indexOf(kind)];
  const home = section === "Overview";
  const gallery = (
    <div className="cards">
      {demos.map(([name, note], i) => (
        <button className="card" key={i} onClick={() => show(i)}>
          <Cover index={i} />
          <div className="info">
            <div>
              <b>{name}</b>
              <p>{note}</p>
            </div>
            <ArrowUpRight size={18} />
          </div>
        </button>
      ))}
    </div>
  );
  const list = (
    <div className="cards">
      {visible.slice(0, home ? 3 : 30).map((p) => (
        <button className="card" key={p.id} onClick={() => editor(p)}>
          <div className="cover">
            <Artwork p={p} />
          </div>
          <div className="info">
            <div>
              <b>{p.title}</b>
              <p>
                {p.kind} · {p.duration}s
              </p>
            </div>
            <ArrowUpRight size={18} />
          </div>
        </button>
      ))}
    </div>
  );
  const btn = ([x, I]) => (
    <button
      className={section === x ? "selected" : ""}
      key={x}
      onClick={() => nav(x)}
    >
      <I />
      {x}
    </button>
  );
  return (
    <div className="shell">
      {open && (
        <button
          aria-label="Close menu"
          className="scrim"
          onClick={() => toggle(false)}
        />
      )}
      <aside className={open ? "open" : ""}>
        <div className="brand">
          <i />
          <strong>CreativeOS</strong>
        </div>
        <nav>
          {menu.slice(0, 3).map(btn)}
          <small>Studios</small>
          {kinds.map((x, i) => {
            const Icon = icons[i];
            return (
              <button key={x} onClick={() => create(x)}>
                <Icon />
                {x}
                {i === 3 ? " builder" : " studio"}
              </button>
            );
          })}
          <small>Production</small>
          {menu.slice(3).map(btn)}
        </nav>
        <div className="account">
          <span>SS</span>
          <div>
            <b>My workspace</b>
            <p>Personal</p>
          </div>
        </div>
      </aside>
      <main>
        <header>
          <div className="row">
            <button
              className="mobile"
              aria-label="Menu"
              onClick={() => toggle(true)}
            >
              <Menu />
            </button>
            <span>Workspace</span> / <b>{section}</b>
          </div>
          <div className="row">
            <button
              aria-label="Search projects"
              onClick={() => {
                nav("Projects");
                setTimeout(
                  () => document.querySelector("input[type=search]")?.focus(),
                  50,
                );
              }}
            >
              <Search />
            </button>
            <button className="primary" onClick={() => create()}>
              <Plus size={17} />
              New project
            </button>
          </div>
        </header>
        <div className="stage" ref={stage}>
          {home ? (
            <>
              <div className="hero">
                <Ribbon />
                <div className="intro">
                  <span>
                    <Sparkles size={15} />
                    Creative workspace
                  </span>
                  <h1>
                    What will you <em>create?</em>
                  </h1>
                  <form onSubmit={submit}>
                    <textarea
                      ref={field}
                      aria-label="Project brief"
                      placeholder={
                        "Describe your " + kind.toLowerCase() + " project…"
                      }
                      value={brief}
                      maxLength={2000}
                      onChange={(e) => type(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.ctrlKey || e.metaKey))
                          e.currentTarget.form.requestSubmit();
                      }}
                    />
                    <div className="bar">
                      <div className="selector">
                        <StudioIcon size={16} />
                        <select
                          aria-label="Studio"
                          value={kind}
                          onChange={(e) => choose(e.target.value)}
                        >
                          {kinds.map((k) => (
                            <option key={k}>{k}</option>
                          ))}
                        </select>
                        <ChevronDown size={14} />
                      </div>
                      <button
                        className="primary"
                        disabled={
                          !brief.trim() || saving || storage === "Connecting"
                        }
                      >
                        Create project <ArrowRight size={16} />
                      </button>
                    </div>
                  </form>
                </div>
              </div>
              <div className="status">
                <span>
                  <Cloud size={15} />
                  {storage}
                </span>
                <span>Template mode · AI off</span>
              </div>
              <div className="heading">
                <h2>Studio showcase</h2>
                <button onClick={() => nav("Asset library")}>
                  View assets <ArrowRight />
                </button>
              </div>
              {gallery}
              <div className="heading">
                <h2>Recent projects</h2>
                <button onClick={() => nav("Projects")}>
                  View all <ArrowRight />
                </button>
              </div>
              {projects.length ? (
                list
              ) : (
                <button className="empty" onClick={() => create()}>
                  <Plus />
                  Start your first project
                </button>
              )}
            </>
          ) : (
            <h1>{section}</h1>
          )}
          {section === "Projects" && (
            <>
              <input
                className="search"
                type="search"
                placeholder="Search titles, briefs and studios"
                value={search}
                onChange={(e) => filter(e.target.value)}
              />
              <p>
                {projects.length} of 30 projects · {storage}. Cloud workspaces
                are tied to this browser cookie.
              </p>
              {visible.length ? list : <p>No projects found.</p>}
            </>
          )}
          {section === "Asset library" && (
            <>
              {gallery}
              {[
                "aureus.webp",
                "velocity.webp",
                "velocity.glb",
                "aureus.mp4",
                "nexus.mp4",
              ].map((f) => (
                <a className="entry" key={f} download href={"/" + f}>
                  {f}
                  <Download />
                </a>
              ))}
            </>
          )}
          {section === "History" && (
            <>
              {history.length === 0 && <p>No saved project changes yet.</p>}
              {history.map((x, i) => (
                <div className="entry" key={i}>
                  {x.slice(25)}
                  <span>{new Date(x.slice(0, 24)).toLocaleString()}</span>
                </div>
              ))}
            </>
          )}
          {section === "Export center" && (
            <>
              <h2>Render queue</h2>
              <p>
                Current tab · One job at a time. Open a project to export it.
                Keep this tab open for downloads.
              </p>
              {!jobs.length && <p>No queued jobs.</p>}
              {jobs.map((j) => (
                <div key={j.id} className="entry">
                  <b>
                    {j.project.title} · {j.format.toUpperCase()}
                  </b>
                  <span>{j.state}</span>
                  {j.url && (
                    <a href={j.url} download={j.project.id + "." + j.format}>
                      <Download />
                    </a>
                  )}
                </div>
              ))}
              <h2>Portfolio downloads</h2>
              {gallery}
            </>
          )}
          {section === "Usage" && (
            <>
              {[
                ["Saved projects", projects.length + " / 30"],
                [
                  "Completed exports in this tab",
                  jobs.filter((x) => x.bytes).length,
                ],
                [
                  "Export size in this tab",
                  (
                    jobs.reduce((s, x) => s + (x.bytes || 0), 0) / 1048576
                  ).toFixed(2) + " MB",
                ],
                ["Paid model usage", "$0 · disabled"],
                ["Storage", storage],
              ].map(([k, v]) => (
                <div key={k} className="entry">
                  {k}
                  <span>{v}</span>
                </div>
              ))}
              <p>
                Provider quotas and bills are separate. Export totals cover the
                last 50 jobs.
              </p>
            </>
          )}
          {section === "Integrations" && (
            <>
              {[
                ["Neon", storage],
                [
                  "Runtime AI & paid plugins",
                  "Disabled · no approved provider",
                ],
                ["Remotion", "Portfolio builds only"],
                ["Blender", "Offline cloud builds only"],
                ["FFmpeg", "Caption films · hosted quota applies"],
                ["GitHub Actions", "Manual dispatch only"],
              ].map(([k, v]) => (
                <div className="entry" key={k}>
                  {k}
                  <span>{v}</span>
                </div>
              ))}
              <a
                className="entry"
                href={service + "/blob/main/docs/integration-audit.md"}
              >
                Compatibility report <ArrowUpRight />
              </a>
              <a className="entry" href={service + "/actions"}>
                Open workflow controls <ArrowUpRight />
              </a>
            </>
          )}
        </div>
      </main>
      {modal !== null && (
        <dialog ref={dialog} onCancel={() => show(null)}>
          <div className="heading">
            <h2>
              {modal === "edit" ? edit.kind + " studio" : demos[modal][0]}
            </h2>
            <button aria-label="Close" onClick={() => show(null)}>
              <X />
            </button>
          </div>
          {modal === "edit" ? (
            <>
              <div className="editor">
                <div>
                  <div className="canvas">
                    <Preview
                      p={{
                        ...edit,
                        title: edit.title.trim() || "…",
                        scenes: edit.scenes.map((x) => x.trim() || "…"),
                        duration: Math.min(
                          30,
                          Math.max(3, Math.round(edit.duration) || 3),
                        ),
                        tempo: Math.min(
                          180,
                          Math.max(60, Math.round(edit.tempo) || 60),
                        ),
                      }}
                    />
                  </div>
                  <p>
                    {edit.kind === "3D"
                      ? "Color preview on Velocity. The GLB download uses the original finish."
                      : edit.kind === "Video"
                        ? "Poster preview. MP4 plays the three captions in sequence."
                        : "Live template preview"}
                  </p>
                  {edit.kind === "3D" && (
                    <a href="/velocity.glb" download>
                      Original GLB ↓
                    </a>
                  )}
                  <p>{edit.brief}</p>
                </div>
                <div>
                  <label>
                    Project title
                    <input
                      maxLength={42}
                      value={edit.title}
                      onChange={(e) => set({ ...edit, title: e.target.value })}
                    />
                  </label>
                  {edit.scenes.map((x, i) => (
                    <label key={i}>
                      Scene {i + 1}
                      <input
                        maxLength={60}
                        value={x}
                        onChange={(e) =>
                          set({
                            ...edit,
                            scenes: edit.scenes.map((s, j) =>
                              i === j ? e.target.value : s,
                            ),
                          })
                        }
                      />
                    </label>
                  ))}
                  <div className="row">
                    {["color", "duration", "tempo"].map((k, i) => (
                      <label key={k}>
                        {["Accent", "Seconds", "BPM"][i]}
                        <input
                          type={i ? "number" : "color"}
                          min={i === 1 ? 3 : 60}
                          max={i === 1 ? 30 : 180}
                          value={edit[k]}
                          onChange={(e) =>
                            set({
                              ...edit,
                              [k]: i ? Number(e.target.value) : e.target.value,
                            })
                          }
                        />
                      </label>
                    ))}
                  </div>
                  <div className="bar">
                    <button
                      disabled={saving}
                      aria-label="Delete project"
                      onClick={async () => {
                        if (
                          confirm("Delete this project?") &&
                          (await save(
                            projects.filter((x) => x.id !== edit.id),
                            "Deleted " + edit.title,
                          ))
                        )
                          show(null);
                      }}
                    >
                      <Trash2 />
                    </button>
                    <button
                      disabled={saving}
                      className="primary"
                      onClick={async () => {
                        if (
                          await save(
                            projects.map((x) => (x.id === edit.id ? edit : x)),
                            "Updated " + edit.title,
                          )
                        ) {
                          show(null);
                          tell("Project saved");
                        }
                      }}
                    >
                      <Check />
                      Save changes
                    </button>
                  </div>
                </div>
              </div>
              <h3>Export current draft</h3>
              <p>
                MP4 uses the caption template. HTML builds a landing page or a
                playable game. WAV uses duration and tempo.
              </p>
              <div className="row wrap">
                {formats.map((f) => (
                  <button
                    key={f}
                    className="chip"
                    onClick={() => enqueue(edit, f)}
                  >
                    {f.toUpperCase()} <Download />
                  </button>
                ))}
              </div>
            </>
          ) : modal === 2 ? (
            <>
              <div className="canvas">
                <Player color="#ff510e" />
              </div>
              <a className="entry" href="/velocity">
                Launch interactive showcase <ArrowUpRight />
              </a>
            </>
          ) : (
            <>
              <video
                controls
                autoPlay
                playsInline
                src={"/" + demos[modal][0].toLowerCase() + ".mp4"}
              />
              <a
                className="entry"
                download
                href={"/" + demos[modal][0].toLowerCase() + ".mp4"}
              >
                Download MP4 <Download />
              </a>
            </>
          )}
          {notice && (
            <div role="status" className="toast">
              {notice}
            </div>
          )}
        </dialog>
      )}
      {notice && modal === null && (
        <div role="status" className="toast">
          {notice}
        </div>
      )}
    </div>
  );
}
