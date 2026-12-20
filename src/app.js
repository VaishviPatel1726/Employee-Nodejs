const express = require('express');
const bodyparser = require('body-parser');
const routes = require('../src/routes/index');
const db = require('./config/db-config')

const app = express();
db();

// middleware

app.use(express.json());

app.use(bodyparser.urlencoded());

// @/api

app.use('/api', routes);

app.get('/employee', (req, res) => {
    res.status(200).json({ message: "employee Working Api.", status: "success" })
});

module.exports = app;