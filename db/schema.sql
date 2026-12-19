CREATE TABLE IF NOT EXISTS creative_workspaces (
  owner_hash text PRIMARY KEY CHECK(length(owner_hash)=64),
  revision integer NOT NULL DEFAULT 1,
  payload jsonb NOT NULL CHECK(jsonb_typeof(payload)='object' AND octet_length(payload::text)<=196608),
  touched_at timestamptz NOT NULL DEFAULT now()
);
REVOKE ALL ON creative_workspaces FROM PUBLIC;
