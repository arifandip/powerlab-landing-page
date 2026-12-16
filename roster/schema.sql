-- D1 schema for the gated client roster.
-- Apply with: npx wrangler d1 execute <your-db-name> --remote --file=roster/schema.sql

CREATE TABLE IF NOT EXISTS roster_access_requests (
	id TEXT PRIMARY KEY,
	full_name TEXT NOT NULL,
	email TEXT NOT NULL,
	phone TEXT NOT NULL,
	company TEXT,
	-- language of the page the request came from: en | id (used for the requester's email and pages)
	lang TEXT NOT NULL DEFAULT 'en' CHECK (lang IN ('en', 'id')),
	-- pending | approved | rejected | blocked (blocked = matched the email-domain blocklist)
	status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected', 'blocked')),
	-- keyed hash of the requester IP, used only for rate limiting; the raw IP is never stored
	ip_hash TEXT,
	-- single-use nonce for the owner's Approve / Reject links; NULL once used
	decision_nonce TEXT,
	-- single-use nonce for the requester's access link; NULL once used
	magic_nonce TEXT,
	created_at INTEGER NOT NULL,
	decided_at INTEGER
);

CREATE INDEX IF NOT EXISTS idx_roster_requests_email ON roster_access_requests (email, created_at);
CREATE INDEX IF NOT EXISTS idx_roster_requests_ip ON roster_access_requests (ip_hash, created_at);
CREATE INDEX IF NOT EXISTS idx_roster_requests_created ON roster_access_requests (created_at);

-- The roster itself. Only served by /api/roster to approved sessions.
CREATE TABLE IF NOT EXISTS roster_clients (
	sort_order INTEGER PRIMARY KEY,
	display_name TEXT NOT NULL,
	-- short label shown under the name, e.g. an industry or "Confidential"
	label TEXT,
	-- data:image/svg+xml;base64,... | data:image/png;base64,... | data:image/jpeg;base64,... | data:image/webp;base64,...
	logo_data_uri TEXT
);
