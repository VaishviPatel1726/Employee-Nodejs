const express = require('express');
const employeeroutes = require('./employee-routes');

const routes = express.Router();


// middleware use

// @employee
routes.use('/employee',employeeroutes);

module.exports = routes;