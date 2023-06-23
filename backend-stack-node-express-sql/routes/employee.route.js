const express = require('express');
const employeeRoute = express.Router();
const employee = require('../controllers/employee.controller.js');

employeeRoute.post('/create', employee.create);

employeeRoute.get('/all',employee.findAll);

employeeRoute.get('/:emp_id/one', employee.findOne);

employeeRoute.put('/:emp_id/update', employee.update);

employeeRoute.delete('/:emp_id/delete', employee.delete);

employeeRoute.get('/checkPhoneNumber', employee.checkPhoneNumber);

employeeRoute.get('/checkEmail', employee.checkEmail);
 
module.exports = employeeRoute;