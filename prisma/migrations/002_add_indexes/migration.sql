/* Indexes migration */

CREATE INDEX idx_tools_created_by ON tools(created_by);
CREATE INDEX idx_connections_tool_id ON connections(tool_id);
CREATE INDEX idx_logs_tool_id ON logs(tool_id);