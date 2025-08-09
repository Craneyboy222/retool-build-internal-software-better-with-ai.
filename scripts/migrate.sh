#!/bin/bash

# Database migration script

# Ensure PostgreSQL is running
sudo service postgresql start

# Run migrations
cat <<EOF | psql -U username -d dbname
CREATE TABLE IF NOT EXISTS users (id SERIAL PRIMARY KEY, username VARCHAR(50) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL, role VARCHAR(20) NOT NULL);
CREATE TABLE IF NOT EXISTS tools (id SERIAL PRIMARY KEY, name VARCHAR(100) NOT NULL, created_by INT REFERENCES users(id), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS connections (id SERIAL PRIMARY KEY, tool_id INT REFERENCES tools(id), type VARCHAR(50) NOT NULL, config JSONB NOT NULL);
CREATE TABLE IF NOT EXISTS logs (id SERIAL PRIMARY KEY, tool_id INT REFERENCES tools(id), action VARCHAR(255), timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
EOF

# Finished
echo "Database migration complete."