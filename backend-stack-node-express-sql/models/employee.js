let mysqlConfig = require("../utilities/mysqlConfig");

let initialize = () => {
  mysqlConfig.getDatabase().query(`
    CREATE TABLE IF NOT EXISTS impiegati (
      emp_id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(250) NOT NULL,
      email VARCHAR(250) NOT NULL,
      designation VARCHAR(250) NOT NULL,
      phoneNumber VARCHAR(250) NOT NULL,
      married TINYINT(1) CHECK (married IN (0, 1)),
      gender VARCHAR(250) NOT NULL
    )
  `, (err, result, fields) => {
    if (err) throw err;
    console.log(result);
  });
}

module.exports = {
  initialize: initialize
}
