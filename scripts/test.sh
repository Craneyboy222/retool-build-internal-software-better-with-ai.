#!/bin/bash

# Test script

# Run backend tests
npm test

# Run frontend tests using React Testing Library
cd client
npm test

# Finished
echo "Testing complete."