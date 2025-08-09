# API Endpoints Documentation

## Overview
This document provides detailed information about the API endpoints available in the Internal Tools Builder Application.

## Endpoints

### Tools
- **GET /api/tools**: Retrieve a list of tools.
- **POST /api/tools**: Create a new tool.
- **GET /api/tools/{id}**: Retrieve a specific tool.
- **PUT /api/tools/{id}**: Update a specific tool.
- **DELETE /api/tools/{id}**: Delete a specific tool.

### Connections
- **POST /api/connections**: Create a new database/API connection.
- **GET /api/connections**: Retrieve all connections.

### Users
- **POST /api/users/login**: User authentication.
- **GET /api/users/{id}**: Retrieve user details.

### Execution
- **POST /api/tools/{id}/execute**: Execute tool logic.

## Error Handling
All endpoints return appropriate HTTP status codes. Common status codes include:
- **200 OK**: Successful operation.
- **201 Created**: Resource successfully created.
- **400 Bad Request**: The request was invalid or cannot be served.
- **401 Unauthorized**: Authentication is required and has failed or has not yet been provided.
- **404 Not Found**: The requested resource could not be found.
- **500 Internal Server Error**: An error occurred on the server.

## Security
All endpoints require authentication via JWT. Ensure tokens are valid and not expired when making requests.