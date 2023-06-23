



const CONFIG = require("../utilities/config").CONFIG;
var mysql = require('mysql');
var connection = mysql.createConnection({
    host: CONFIG.DB_URL.host,
    user: CONFIG.DB_URL.user,
    password: CONFIG.DB_URL.password,
    database: CONFIG.DB_URL.database
});

connection.connect(() => {
    require("../models/employee").initialize();
});

const getDatabase = () => {
    return connection;
}

module.exports = {
    getDatabase: getDatabase
}

