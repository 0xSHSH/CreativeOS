import { neon } from "@neondatabase/serverless";
import { movie } from "../../../lib/movie.mjs";
import { cookies } from "next/headers";
export const maxDuration = 45;
import { validate, website, artwork } from "../../../lib/projects.mjs";
import { score } from "../../../lib/sound.mjs";
import sharp from "sharp";
export async function POST(req) {
  if (
    req.headers.get("x-studio") !== "1" ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return new Response(null, { status: 403 });
  if (Number(req.headers.get("content-length")) > 18000)
    return new Response(null, { status: 413 });
  try {
    const { project, format } = await req.json(),
      p = validate(project);
    if (format === "mp4") {
      const token = (await cookies()).get("creative_workspace")?.value;
      if (
        !token ||
        !/^[a-f0-9]{64}$/.test(token) ||
        req.headers.get("x-render") !== "approved"
      )
        return new Response(null, { status: 403 });
      try {
        if (process.env.VERCEL) {
          if (!process.env.DATABASE_URL)
            return new Response("No quota store", { status: 503 });
          const sql = neon(process.env.DATABASE_URL);
          const [slot] =
            await sql`INSERT INTO creative_render_budget(day,attempts) VALUES((now() at time zone 'utc')::date,1)
      ON CONFLICT(day) DO UPDATE SET attempts=creative_render_budget.attempts+1 WHERE creative_render_budget.attempts<10 RETURNING attempts`;
          if (!slot)
            return new Response("Daily limit", {
              status: 429,
              headers: { "x-daily-limit": "1" },
            });
        }
        const data = await movie(p, token);
        return new Response(data, {
          headers: {
            "Content-Type": "video/mp4",
            "Content-Disposition": 'attachment; filename="film.mp4"',
          },
        });
      } catch (e) {
        return new Response("Render unavailable", {
          status: e.message === "Busy" ? 429 : 503,
        });
      }
    }
    const types = {
      json: "application/json",
      svg: "image/svg+xml",
      png: "image/png",
      wav: "audio/wav",
      html: "text/html",
    };
    if (!Object.hasOwn(types, format)) throw Error();
    const data =
      format === "json"
        ? JSON.stringify(p, null, 2)
        : format === "html"
          ? website(p, p.kind === "Game")
          : format === "wav"
            ? score(p.duration, 110, 60 / p.tempo)
            : format === "png"
              ? await sharp(Buffer.from(artwork(p)))
                  .png()
                  .toBuffer()
              : artwork(p, p.kind === "Motion");
    return new Response(data, {
      headers: {
        "Content-Type": types[format],
        "Content-Disposition": 'attachment; filename="studio.' + format + '"',
        "X-Content-Type-Options": "nosniff",
        "Content-Security-Policy": "sandbox",
      },
    });
  } catch {
    return new Response("Invalid export", { status: 400 });
  }
}
