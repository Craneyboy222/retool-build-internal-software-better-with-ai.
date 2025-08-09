#!/bin/bash

# Database seeding script

# Ensure PostgreSQL is running
sudo service postgresql start

# Seed the database with initial data
cat <<EOF | psql -U username -d dbname
INSERT INTO users (username, password_hash, role) VALUES ('admin', crypt('adminpassword', gen_salt('bf')), 'admin');
INSERT INTO users (username, password_hash, role) VALUES ('user', crypt('userpassword', gen_salt('bf')), 'user');
EOF

# Finished
echo "Database seeding complete."