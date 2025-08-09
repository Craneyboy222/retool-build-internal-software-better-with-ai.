#!/bin/bash

# Deployment script

# Ensure the latest code is pulled from the main branch

git checkout main
git pull origin main

# Build the project
./scripts/build.sh

# Push the build to AWS S3 or deploy via AWS Elastic Beanstalk
# Assuming Elastic Beanstalk CLI is configured
eb deploy

# Finished
echo "Deployment complete."