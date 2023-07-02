let dbConfig = require("../utilities/mysqlConfig");
let util = require("../utilities/util.js");
const async = require('async');




let checkDuplicate = (data, callback) => {

  let query = "SELECT * FROM impiegati WHERE (email = ? OR phoneNumber = ?)";
  if (data.emp_id) query+=" AND emp_id != ?";

  let params = [data.email, data.phoneNumber, data.emp_id];

  dbConfig.getDatabase().query(query, params, (err, results) => {


    if (results.length == 0)
    {
      callback(err, "");
      return;
    }

    let t = results.entries().next().value[1];

    let x = 0;
    x += (t.phoneNumber == data.phoneNumber)?1:0;
    x += (t.email == data.email)?2:0;
    let msg = "";

    switch (x)
    {
      case 1:
        msg = "phone number duplicated";
        break;
      case 2:
        msg = "email duplicated";
        break;
      case 3:
        msg = "phone number and email duplicated";
        break;
    }


    callback(err, msg);
  });

}


let empOperation = (data, callback) => {

  let query = "";
  let values = [data.name, data.email, data.designation, data.phoneNumber, data.married ? 1 : 0, data.gender];
  let status;


  checkDuplicate(data, (err, ret) => {

    if (err)
    {
      callback(err);
      return;
    }
    
    if (ret)
    {
      callback(ret);
      return;
    }


    if (data.emp_id)
    {
      //aggiorno
      query = "UPDATE impiegati SET name = ?, email = ?, designation = ?, phoneNumber = ?, married = ?, gender = ? WHERE emp_id = ?";
      values.push(data.emp_id);
      status = util.statusMessage.DATA_CREATED;
    }
    else
    {
      //creo
      query = "INSERT INTO impiegati (name, email, designation, phoneNumber, married, gender) VALUES (?, ?, ?, ?, ?, ?)";
      status = util.statusMessage.DATA_UPDATED;
    }

    dbConfig.getDatabase().query(query, values, (err, results) => {
      if (err) {
        return callback(err);
      }
      callback(null, { statusCode: util.statusCode.TWO_ZERO_ONE, statusMessage: status });
    });
  });
};



let getEmployees = (data, callback) => {
  
  const query = `SELECT * FROM impiegati`;
  dbConfig.getDatabase().query(query, (err, results) => {
    if (err) {
      callback(err);
      return;
    }
    if (results.length === 0) {
      const errorResponse = {
        statusCode: util.statusCode.FOUR_ZERO_FOUR,
        statusMessage: util.statusMessage.EMPLOYEES_NOT_FOUND
      };
      callback(errorResponse);
      return;
    }
    callback(null, results);
  });
};



let getEmployeeById = (data, callback) => {
  const { emp_id } = data;

  const query = 'SELECT * FROM impiegati WHERE emp_id = ?';
  dbConfig.getDatabase().query(query, [emp_id], (err, results) => {
    if (err) {
      callback(err);
      return;
    }
    if (results.length === 0) {
      const errorResponse = {
        statusCode: util.statusCode.FOUR_ZERO_FOUR,
        statusMessage: util.statusMessage.EMPL_ID_NOT_FOUND
      };
      callback(errorResponse);
      return;
    }
    const employee = results[0];
    callback(null, employee);
  });
};




//tiene la tracciabilita delle entita eliminate 
let deleteEmployeeById = (data, callback) => {
  const { emp_id } = data;

  const checkEmployeeExistence = (emp_id, callback) => {
    const query = 'SELECT * FROM impiegati WHERE emp_id = ?';
    dbConfig.getDatabase().query(query, [emp_id], (err, results) => {
      if (err) {
        return callback(err);
      }
      if (results.length === 0) {
        const errorResponse = {
          statusCode: util.statusCode.FOUR_ZERO_FOUR,
          statusMessage: util.statusMessage.EMPL_ID_NOT_FOUND,
        };
        return callback(errorResponse);
      }
      callback(null);
    });
  };

  checkEmployeeExistence(emp_id, (err) => {
    if (err) {
      return callback(err);
    }

    const query = 'DELETE FROM impiegati WHERE emp_id = ?';
    dbConfig.getDatabase().query(query, [emp_id], (err, results) => {
      if (err) {
        return callback(err);
      }
      // Controllo se sono state eliminate righe
      if (results.affectedRows === 0) {
        const errorResponse = {
          statusCode: util.statusCode.FOUR_ZERO_FOUR,
          statusMessage: util.statusMessage.EMPL_ID_NOT_FOUND,
        };
        return callback(errorResponse);
      }
      callback(null, { message: 'Employee deleted successfully' });
    });
  });
};



//controllo phoneNumber - angular form
let checkPhoneNumber = (data, callback) => {
// data --> i= insert; u=update
  let query;
  let params;

  if (data.id != null){ // update
  query = 'SELECT * FROM impiegati WHERE phoneNumber = ? AND emp_id != ?';
  params = [data.num, data.id];

  }else{ // create
    query = 'SELECT * FROM impiegati WHERE phoneNumber = ?';
    params = [data.num];
  }

  dbConfig.getDatabase().query(query, params, 
    (err, results) => {
    callback(results.length == 0);
  });

};



//controllo email - angular form
let checkEmail = (data, callback) => {

  let query;
  let params;

  if (data.id != null){
    query = 'SELECT * FROM impiegati WHERE email = ? AND emp_id != ?';
    params = [data.email, data.id];

  }else{
    query = 'SELECT * FROM impiegati WHERE email = ?';
    params = [data.email];
  }

  dbConfig.getDatabase().query(query, params, 
    (err, results) => {
    callback(results.length == 0);
  });

};



module.exports = {

  empOperation: empOperation,
  getEmployees: getEmployees,
  deleteEmployeeById: deleteEmployeeById,
  getEmployeeById: getEmployeeById,
  checkPhoneNumber: checkPhoneNumber,
  checkEmail: checkEmail,
  
}
