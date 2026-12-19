import { neon } from "@neondatabase/serverless";
import { cookies } from "next/headers";
import { randomBytes, createHash } from "node:crypto";
import { parseWorkspace } from "../../../lib/projects.mjs";
const reply = (body, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
async function workspace(req, write) {
  const jar = await cookies();
  let key = jar.get("creative_workspace")?.value;
  if (!key || !/^[a-f0-9]{64}$/.test(key)) {
    if (write) return reply({ error: "Reload to start a session" }, 401);
    key = randomBytes(32).toString("hex");
    jar.set("creative_workspace", key, {
      httpOnly: true,
      secure: !!process.env.VERCEL,
      sameSite: "strict",
      maxAge: 31536000,
      path: "/",
    });
  }
  const owner = createHash("sha256").update(key).digest("hex");
  try {
    if (!process.env.DATABASE_URL)
      return reply({ error: "Cloud storage unconfigured" }, 503);
    const sql = neon(process.env.DATABASE_URL);
    if (!write) {
      const [row] =
        await sql`SELECT payload,revision FROM creative_workspaces WHERE owner_hash=${owner}`;
      return reply(
        row || { revision: 0, payload: { projects: [], history: [] } },
      );
    }
    if (
      !req.headers.get("content-type")?.startsWith("application/json") ||
      req.headers.get("x-studio") !== "1" ||
      !["same-origin", null].includes(req.headers.get("sec-fetch-site"))
    )
      return reply({}, 403);
    if (Number(req.headers.get("content-length")) > 175000)
      return reply({}, 413);
    let payload, revision;
    try {
      const data = await req.json();
      revision = data.revision;
      if (!Number.isSafeInteger(revision) || revision < 0) throw Error();
      payload = JSON.stringify(parseWorkspace(data));
      if (Buffer.byteLength(payload) > 175000) return reply({}, 413);
    } catch {
      return reply({}, 400);
    }
    const [row] =
      revision === 0
        ? await sql`INSERT INTO creative_workspaces(owner_hash,payload) VALUES(${owner},${payload}::jsonb) ON CONFLICT DO NOTHING RETURNING revision`
        : await sql`UPDATE creative_workspaces SET payload=${payload}::jsonb,revision=revision+1,touched_at=now() WHERE owner_hash=${owner} AND revision=${revision} RETURNING revision`;
    return row ? reply(row) : reply({}, 409);
  } catch {
    return reply({ error: "Database unavailable" }, 503);
  }
}
export const GET = (req) => workspace(req, false);
export const PUT = (req) => workspace(req, true);
