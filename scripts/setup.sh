#!/bin/bash

# Setup script for initial environment configuration

# Update package list and install necessary packages
sudo apt-get update
sudo apt-get install -y curl build-essential

# Install Node.js and npm
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PostgreSQL
sudo apt-get install -y postgresql postgresql-contrib

# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Set up environment variables
export NODE_ENV=production
export DATABASE_URL=postgres://username:password@localhost:5432/dbname

# Install project dependencies
npm install

# Generate JWT secret
export JWT_SECRET=$(openssl rand -base64 32)

# Finished
echo "Setup complete. Environment is ready."