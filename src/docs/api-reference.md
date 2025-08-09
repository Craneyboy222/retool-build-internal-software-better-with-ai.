# API Reference for Internal Tools Builder

## Introduction
This document serves as a comprehensive reference for the API endpoints available in the Internal Tools Builder Application.

## Tools API
### Retrieve Tools
**GET /api/tools**
- Retrieves a list of all tools.
- **Response**: 200 OK with a list of tools in JSON format.

### Create Tool
**POST /api/tools**
- Creates a new tool.
- **Request Body**: JSON object with tool details.
- **Response**: 201 Created with the new tool's ID.

### Retrieve Tool by ID
**GET /api/tools/{id}**
- Retrieves a specific tool by ID.
- **Response**: 200 OK with tool details.

### Update Tool
**PUT /api/tools/{id}**
- Updates a specific tool.
- **Request Body**: JSON object with updated tool details.
- **Response**: 200 OK on success.

### Delete Tool
**DELETE /api/tools/{id}**
- Deletes a specific tool.
- **Response**: 204 No Content on success.

## Connections API
### Create Connection
**POST /api/connections**
- Creates a new database/API connection.
- **Request Body**: JSON object with connection details.
- **Response**: 201 Created with the new connection's ID.

### Retrieve Connections
**GET /api/connections**
- Retrieves all connections.
- **Response**: 200 OK with connections list.

## Users API
### User Authentication
**POST /api/users/login**
- Authenticates a user.
- **Request Body**: JSON object with username and password.
- **Response**: 200 OK with JWT token.

### Retrieve User
**GET /api/users/{id}**
- Retrieves user details by ID.
- **Response**: 200 OK with user details.

## Execution API
### Execute Tool Logic
**POST /api/tools/{id}/execute**
- Executes the logic of a specific tool.
- **Request Body**: JSON object with execution parameters.
- **Response**: 200 OK with execution results.

## Error Codes
- **400 Bad Request**: Invalid input or request format.
- **401 Unauthorized**: Authentication failed.
- **404 Not Found**: Resource not found.
- **500 Internal Server Error**: General server error.

## Security Practices
- Ensure all requests are made over HTTPS.
- Use JWT tokens for authentication.
- Validate input and sanitize outputs to prevent injections.

For further details, refer to the [OpenAPI Specification](./openapi.yaml).