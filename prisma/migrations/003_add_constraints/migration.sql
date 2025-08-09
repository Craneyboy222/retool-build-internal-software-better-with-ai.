/* Constraints migration */

ALTER TABLE users ADD CONSTRAINT chk_role CHECK (role IN ('admin', 'developer', 'viewer'));
ALTER TABLE connections ADD CONSTRAINT chk_connection_type CHECK (type IN ('SQL', 'NoSQL', 'API'));
ALTER TABLE tools ADD CONSTRAINT chk_tool_name CHECK (length(name) > 0);