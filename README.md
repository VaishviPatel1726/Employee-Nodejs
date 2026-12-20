# Employee CRUD - Node.js

A backend project built with Node.js, Express.js, and MongoDB using Mongoose. The project currently contains the basic Express server setup, middleware configuration, MongoDB connection setup, and initial API routing structure.

## Technologies Used

- Node.js – JavaScript runtime environment
- Express.js – Web framework for creating the server and APIs
- MongoDB – NoSQL database
- Mongoose – ODM library for connecting Node.js with MongoDB
- Body-parser – Middleware for parsing URL-encoded request data

## Project Structure

Employe-CRUD-Nodejs/
│
├── server.js
├── package.json
├── package-lock.json
│
└── src/
    ├── app.js
    │
    ├── config/
    │   └── db-config.js
    │
    ├── modal/
    │
    └── routes/
        └── index.js

## Project Setup

1. Clone or Download the Project

Download the project and open the Employe-CRUD-Nodejs folder in Visual Studio Code.

2. Install Dependencies

Open the terminal in the project folder and run:
npm install

3. Start MongoDB

Make sure MongoDB is installed and the MongoDB service is running locally.

The current database connection configured in src/config/db-config.js is:
mongodb://localhost:27017/employee

The database name is employee.

4. Run the Project

Start the server using:
node server.js

The server is configured to run on:

http://localhost:3000

If the server starts successfully, the terminal displays:

server is running on port 3000

## Current API Endpoint

### Check Employee API

Method: GET
URL:
  http://localhost:3000/employeeroute

Response:
  {
  "message": "employee Working Api.",
  "status": "success"
}

## Main Files Explained

| File | Description |
|---|---|
| `server.js` | Imports the Express application and starts the server on port 3000. |
| `src/app.js` | Creates the Express app, connects the database, configures middleware, and registers the `/api` route. |
| `src/config/db-config.js` | Establishes a connection to the local MongoDB database named `employee`. |
| `src/routes/index.js` | Contains the initial route structure. Employee route registration is currently commented out. |
| `package.json` | Contains project metadata, dependencies, and npm scripts. |

## Project Status

The supplied project currently provides the backend foundation and a basic employee API check 
endpoint. The Employee model and Create, Read, Update, and Delete (CRUD) route 
implementations are not present in the supplied source files yet.

## Author

#### Employee CRUD - Node.js Project

## Project Explain Video

Link : https://drive.google.com/file/d/1GENj-g73_HaO_9UpJxc0HRWkRm4Hh7Ae/view?usp=sharing
