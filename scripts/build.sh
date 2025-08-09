#!/bin/bash

# Build script

# Build React frontend
cd client
npm run build
cd ..

# Bundle backend using a tool like webpack or simply transpile
# Assuming we use Babel for transpilation
npx babel src --out-dir dist

# Finished
echo "Build complete."