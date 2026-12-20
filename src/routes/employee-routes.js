const express = require('express');
const {query} = require ('express-validator')
const {createEmployeeControllre, retriveEmployeeControllre,upadateEmployeeController,deleteEmployeeController} = require ('../controllers/employee-controller')


const { json } = require('body-parser');
const route = express.Router();



// @/employee = post
route.post('/',createEmployeeControllre);

// @/employee = get

route.get('/',retriveEmployeeControllre);

// @employee = put
route.put('/:id',upadateEmployeeController);

// @employrr = delete
route.delete('/:id',deleteEmployeeController)


module.exports = route;