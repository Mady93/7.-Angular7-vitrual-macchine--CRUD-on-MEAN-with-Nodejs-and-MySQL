let async = require('async');
const { parseString } = require('xml2js');
let util = require('../utilities/util');
let employeeDAO = require('../DAO/employeeDAO');



exports.create = (req, res) => {
    async.auto({
        employee: (cb) => {
            var dataToSet = {
                "name": req.body.name,
                "email": req.body.email,
                "designation": req.body.designation,
                "phoneNumber": req.body.phoneNumber,
                "married": req.body.married ? 1 : 0,
                "gender": req.body.gender
            };

            //employeeDAO.createEmployee(dataToSet, (err, dbData) => {
            employeeDAO.empOperation(dataToSet, (err, dbData) => {
                if (err) {
                    if (err.message === util.statusMessage.EMPL_WITH_EMAIL_EXIST) {
                        // Gestisci l'errore di duplicazione per email
                        cb(null, { "statusCode": util.statusCode.ONE_ZERO_ZERO, "statusMessage": err.message });
                    } else if (err.message === util.statusMessage.EMPL_WITH_PHONE_EXIST) {
                        // Gestisci l'errore di duplicazione di phoneNumber
                        cb(null, { "statusCode": util.statusCode.ONE_ZERO_ZERO, "statusMessage": err.message });
                    } else if (err.message === util.statusMessage.EMPL_BOUTH_EXIST) {
                        // Gestisci l'errore di duplicazione per phoneNumber ed email
                        cb(null, { "statusCode": util.statusCode.ONE_ZERO_ZERO, "statusMessage": err.message });
                    } else {
                        cb(null, { "statusCode": util.statusCode.FOUR_ZERO_ONE, "statusMessage": util.statusMessage.UNAUTHORIZED });
                    }
                    return;
                }

                cb(null, { "statusCode": util.statusCode.TWO_ZERO_ONE, "statusMessage": util.statusMessage.DATA_CREATED, "result": dataToSet });
            });
        }
    }, (err, response) => {
        res.send(response.employee);
    });
};



exports.findAll = (req, res) => {
    async.auto(
        {
            employee: (callback) => {
                employeeDAO.getEmployees({}, (err, dbData) => {
                    if (err) {

                        if (err.statusMessage === util.statusMessage.EMPLOYEES_NOT_FOUND) {
                            callback(null,{
                                statusCode: util.statusCode.FOUR_ZERO_FOUR,
                                statusMessage: util.statusMessage.EMPLOYEES_NOT_FOUND
                            });
                        } else {
                            callback(null,{
                                statusCode: util.statusCode.FIVE_ZERO_ZERO,
                                statusMessage: util.statusMessage.INTERNAL_SERVER_ERROR
                            });
                        }
                        return;
                    }
                    callback(null, dbData);
                });
            },
        },
        (err, response) => {
            if (err) {
                res.status(err.statusCode).send(err.statusMessage);
                return;
            }
            res.send(response.employee);
        }
    );
};



exports.findOne = (req, res) => {
    async.auto(
        {
            employee: (cb) => {
                var dataToGet = {
                    emp_id: req.params.emp_id, // Utilizza req.params invece di req.body per ottenere l'ID dalla URL
                };

                employeeDAO.getEmployeeById(dataToGet, (err, dbData) => {
                    if (err) {
                        if (err.statusMessage === util.statusMessage.EMPL_ID_NOT_FOUND) {
                            cb(null,{
                                statusCode: err.statusCode,
                                statusMessage: util.statusMessage.EMPL_ID_NOT_FOUND,
                            });
                        } else {
                            cb(null,{
                                statusCode: util.statusCode.FIVE_ZERO_ZERO,
                                statusMessage: util.statusMessage.INTERNAL_SERVER_ERROR,
                            });
                        }
                        return;
                    }
                    cb(null, dbData);
                });
            },
        },
        (err, response) => {
            if (err) {
                res.status(err.statusCode).send(err.statusMessage);
                return;
            }
            res.send(response.employee);
        }
    );
};



exports.update = (req, res) => {
    async.auto(
      {
        employee: (callback) => {
          const { emp_id } = req.params;
  
          const dataToSet = {
            emp_id: emp_id,
            name: req.body.name,
            email: req.body.email,
            designation: req.body.designation,
            phoneNumber: req.body.phoneNumber,
            married: req.body.married ? 1 : 0,
            gender: req.body.gender
          };
  
          //employeeDAO.updateEmployeeById(dataToSet, (err, dbData) => {
        employeeDAO.empOperation(dataToSet, (err, dbData) => {
            if (err) {
              if (err.statusMessage === util.statusMessage.EMPL_ID_NOT_FOUND) {
                callback(null,{ 
                    statusCode: util.statusCode.FOUR_ZERO_FOUR,
                    statusMessage: util.statusMessage.EMPL_ID_NOT_FOUND,
                     });

              } else if (err.statusMessage === util.statusMessage.EMPL_WITH_EMAIL_EXIST) {
                // Gestisci l'errore di duplicazione per email
                callback(null, { 
                    statusCode: util.statusCode.ONE_ZERO_ZERO, 
                    statusMessage: util.statusMessage.EMPL_WITH_EMAIL_EXIST });

              } else if (err.statusMessage === util.statusMessage.EMPL_WITH_PHONE_EXIST) {
                // Gestisci l'errore di duplicazione di phoneNumber
                callback(null, { 
                    statusCode: util.statusCode.ONE_ZERO_ZERO, 
                    statusMessage: util.statusMessage.EMPL_WITH_PHONE_EXIST 
                });

              } else{ err.statusMessage === util.statusMessage.EMPL_BOUTH_EXIST 
                // Gestisci l'errore di duplicazione per phoneNumber ed email
                callback(null, { statusCode: util.statusCode.ONE_ZERO_ZERO, 
                    statusMessage: util.statusMessage.EMPL_BOUTH_EXIST 
                });
              }
              return;
            }
            callback(null, { statusCode: util.statusCode.TWO_ZERO_ONE, 
                statusMessage: util.statusMessage.DATA_UPDATED, 
                "result": dataToSet 
            });
        });
        }
    },  (err, response) => {
        if (err) {
            res.status(err.statusCode).send({"statusCode": err.statusCode, "statusMessage": err.statusMessage});
            return;
        }
        res.send({"statusCode":response.employee.statusCode, "statusMessage":response.employee.statusMessage});
    });
};



exports.delete = (req, res) => {
    const { emp_id } = req.params;

    async.auto(
        {
            removeEmployee: (callback) => {
                if (!emp_id) {
                    const errorResponse = {
                        statusCode: util.statusCode.FOUR_ZERO_FOUR,
                        statusMessage: util.statusMessage.EMPL_ID_NOT_FOUND,
                    };
                    callback(errorResponse);
                    return;
                }

                const employee = {
                    emp_id: emp_id,
                };

                employeeDAO.deleteEmployeeById(employee, (err, dbData) => {
                    if (err) {
                        if (err.statusMessage === util.statusMessage.EMPL_ID_NOT_FOUND) {
                            const errorResponse = {
                                statusCode: util.statusCode.FOUR_ZERO_FOUR,
                                statusMessage: err.statusMessage,
                            };
                            callback(errorResponse);
                        } else {
                            const errorResponse = {
                                "statusCode": util.statusCode.FIVE_ZERO_ZERO,
                                "statusMessage": util.statusMessage.INTERNAL_SERVER_ERROR,
                            };
                            callback(errorResponse);
                        }
                        return;
                    }

                    const successResponse = {
                        "statusCode": util.statusCode.TWO_ZERO_ONE,
                        "statusMessage": util.statusMessage.DELETE_DATA,
                    };
                    callback(null, successResponse);
                });
            },
        },
        (err, response) => {
            if (err) {
                //res.status(err.statusCode).send(err.statusMessage);
                res.status(err.statusCode).send({"statusCode": err.statusCode, "statusMessage": err.statusMessage});
                return;
            }
            res.send({ "statusCode": response.removeEmployee.statusCode, "statusMessage": response.removeEmployee.statusMessage
         });

        }
    );
};



//controllo phoneNumber - angular form
exports.checkPhoneNumber = (req, res) => {
    async.auto(
        {
            available: (cb) => {

                let data = {num: req.query.num};
                
                if (req.query.id != null) data["id"] = req.query.id;

                employeeDAO.checkPhoneNumber(data, (res) => {
                    cb(null, res);
                });
            }
        },
        (err, x) => 
        {
            res.send(x);
        }
    );
};



//controllo email - angular form
exports.checkEmail = (req, res) => {
    async.auto(
        {
            available: (cb) => {

                let data = {email: req.query.email};
                if (req.query.id != null) data["id"] = req.query.id;

                //let data = {id: req.query.id, email: req.query.email};

                employeeDAO.checkEmail(data, (res) => {
                    cb(null, res);
                });
            }
        },
        (err, x) => 
        {
            res.send(x);
        }
    );
};