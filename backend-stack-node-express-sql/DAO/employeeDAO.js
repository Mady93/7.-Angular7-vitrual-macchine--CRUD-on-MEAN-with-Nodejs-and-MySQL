let dbConfig = require("../utilities/mysqlConfig");
let util = require("../utilities/util.js");
const async = require('async');




let checkDuplicate = (data, callback) => {

  let query = "SELECT * FROM impiegati WHERE (email = ? OR phoneNumber = ?)";
  if (data.emp_id) query+=" AND emp_id != ?";

  let params = [data.email, data.phoneNumber, data.emp_id];

  dbConfig.getDatabase().query(query, params, (err, results) => {
    callback(err, results.length > 0);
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
      callback("email or phone number duplicated");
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



/*let createEmployee = (dataToSet, callback) => {
  const { name, email, designation, phoneNumber, married, gender } = dataToSet;

  const checkDuplicateEmail = (email, callback) => {
    const query = `SELECT * FROM impiegati WHERE email = '${email}'`;

    dbConfig.getDatabase().query(query, (err, results) => {
      if (err) {
        callback(err);
        return;
      }

      const isDuplicate = results.length > 0;
      callback(null, isDuplicate);
    });
  };

  const checkDuplicatePhoneNumber = (phoneNumber, callback) => {
    const query = `SELECT * FROM impiegati WHERE phoneNumber = '${phoneNumber}'`;

    dbConfig.getDatabase().query(query, (err, results) => {
      if (err) {
        callback(err);
        return;
      }

      const isDuplicate = results.length > 0;
      callback(null, isDuplicate);
    });
  };

  checkDuplicateEmail(email, (err, isDuplicateEmail) => {
    if (err) {
      callback(err);
      return;
    }

    checkDuplicatePhoneNumber(phoneNumber, (err, isDuplicatePhoneNumber) => {
      if (err) {
        callback(err);
        return;
      }

      if (isDuplicateEmail && isDuplicatePhoneNumber) {
        // Entrambi i duplicati sono presenti
        const errorMessage = util.statusMessage.EMPL_BOUTH_EXIST;
        const error = new Error(errorMessage);
        callback(error);
        return;
      }

      if (isDuplicateEmail) {
        // Impiegato con la stessa email già presente
        const errorMessage = util.statusMessage.EMPL_WITH_EMAIL_EXIST;
        const error = new Error(errorMessage);
        callback(error);
        return;
      }

      if (isDuplicatePhoneNumber) {
        // Impiegato con lo stesso numero di telefono già presente
        const errorMessage = util.statusMessage.EMPL_WITH_PHONE_EXIST;
        const error = new Error(errorMessage);
        callback(error);
        return;
      }

      // Nessun duplicato trovato, procedi con l'inserimento
      const query = `INSERT INTO impiegati (name, email, designation, phoneNumber, married, gender) VALUES ('${name}', '${email}', '${designation}', '${phoneNumber}', ${married ? 1 : 0}, '${gender}')`;
      dbConfig.getDatabase().query(query, (err, results) => {
        if (err) {
          callback(err);
          return;
        }

        // Chiamata al callback con successo e risultati
        callback(null, results);
      });
    });
  });
};*/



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



/*let updateEmployeeById = (data, callback) => {
  const { emp_id, name, email, designation, phoneNumber, married, gender } = data;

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

  const checkDuplicateEmail = (email, callback) => {
    const query = `SELECT * FROM impiegati WHERE email = ? AND emp_id != ?`;

    dbConfig.getDatabase().query(query, [email, emp_id], (err, results) => {
      if (err) {
        callback(err);
        return;
      }

      const isDuplicate = results.length > 0;
      callback(null, isDuplicate);
    });
  };

  const checkDuplicatePhoneNumber = (phoneNumber, callback) => {
    const query = `SELECT * FROM impiegati WHERE phoneNumber = ? AND emp_id != ?`;

    dbConfig.getDatabase().query(query, [phoneNumber, emp_id], (err, results) => {
      if (err) {
        callback(err);
        return;
      }

      const isDuplicate = results.length > 0;
      callback(null, isDuplicate);
    });
  };

  async.parallel(
    {
      employee: (callback) => {
        checkEmployeeExistence(emp_id, callback);
      },
      duplicateEmail: (callback) => {
        if (email !== data.oldEmail) {
          checkDuplicateEmail(email, callback);
        } else {
          callback(null, false);
        }
      },
      duplicatePhoneNumber: (callback) => {
        if (phoneNumber !== data.oldPhoneNumber) {
          checkDuplicatePhoneNumber(phoneNumber, callback);
        } else {
          callback(null, false);
        }
      },
    },
    (err, results) => {
      if (err) {
        return callback(err);
      }

      const employeeResult = results.employee;
      if (employeeResult && employeeResult.statusMessage === util.statusMessage.EMPL_ID_NOT_FOUND) {
        const errorResponse = {
          statusCode: util.statusCode.FOUR_ZERO_FOUR,
          statusMessage: util.statusMessage.EMPL_ID_NOT_FOUND,
        };
        return callback(errorResponse);
      }

      const duplicateEmailResult = results.duplicateEmail;
      const duplicatePhoneNumberResult = results.duplicatePhoneNumber;

      if (duplicateEmailResult && duplicatePhoneNumberResult) {
        const errorResponse = {
          statusCode: util.statusCode.ONE_ZERO_ZERO,
          statusMessage: util.statusMessage.EMPL_BOUTH_EXIST,
        };

        return callback(errorResponse);
      } else if (duplicateEmailResult) {
        const errorResponse = {
          statusCode: util.statusCode.ONE_ZERO_ZERO,
          statusMessage: util.statusMessage.EMPL_WITH_EMAIL_EXIST,
        };

        return callback(errorResponse);
      } else if (duplicatePhoneNumberResult) {
        const errorResponse = {
          statusCode: util.statusCode.ONE_ZERO_ZERO,
          statusMessage: util.statusMessage.EMPL_WITH_PHONE_EXIST,
        };

        return callback(errorResponse);
      }

      const query = `UPDATE impiegati SET name = ?, email = ?, designation = ?, phoneNumber = ?, married = ?, gender = ? WHERE emp_id = ?`;
      const values = [name, email, designation, phoneNumber, married ? 1 : 0, gender, emp_id];

      dbConfig.getDatabase().query(query, values, (err, results) => {
        if (err) {
          return callback(err);
        }
        callback(null, { statusCode: util.statusCode.TWO_ZERO_ONE, statusMessage: util.statusMessage.DATA_UPDATED });
      });
    }
  );
};*/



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
  getEmployees: getEmployees,
  //createEmployee: createEmployee,
  deleteEmployeeById: deleteEmployeeById,
  //updateEmployeeById: updateEmployeeById,
  getEmployeeById: getEmployeeById,
  checkPhoneNumber: checkPhoneNumber,
  checkEmail: checkEmail,
  empOperation: empOperation
}
