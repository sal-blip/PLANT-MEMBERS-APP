-- Offline design for a server-owned crosswalk. No migration was run in Overskill.
-- One opaque member key per verified platform account. Never key by email.
CREATE TABLE member_identity (
  member_id TEXT PRIMARY KEY NOT NULL CHECK (length(trim(member_id)) > 0),
  issuer TEXT NOT NULL CHECK (length(trim(issuer)) > 0),
  subject TEXT NOT NULL CHECK (length(trim(subject)) > 0),
  UNIQUE(issuer, subject)
);
CREATE TABLE app_link (
  member_id TEXT NOT NULL REFERENCES member_identity(member_id),
  app_id TEXT NOT NULL CHECK (app_id IN ('erBlBx', 'eRyBVr')),
  app_user_id TEXT NOT NULL CHECK (length(trim(app_user_id)) > 0),
  PRIMARY KEY (app_id, app_user_id),
  UNIQUE (member_id, app_id)
);
