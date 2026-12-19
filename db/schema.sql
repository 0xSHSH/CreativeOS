CREATE TABLE IF NOT EXISTS creative_workspaces (
  owner_hash text PRIMARY KEY CHECK(length(owner_hash)=64),
  revision integer NOT NULL DEFAULT 1,
  payload jsonb NOT NULL CHECK(jsonb_typeof(payload)='object' AND octet_length(payload::text)<=196608),
  touched_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON creative_workspaces FROM PUBLIC;
CREATE TABLE IF NOT EXISTS creative_render_budget (
  day date PRIMARY KEY,
  attempts integer NOT NULL CHECK(attempts BETWEEN 1 AND 10)
);
REVOKE ALL ON creative_render_budget FROM PUBLIC;
