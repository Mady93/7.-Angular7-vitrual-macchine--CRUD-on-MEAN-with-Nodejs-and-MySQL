const express = require('express');
const bodyParser = require('body-parser');

const config = require('./utilities/config.js');
const mysqlConfig = require('./utilities/mysqlConfig.js');

const app = express();

app.use(express.json());

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

//Enable CORS for all HTTP methods
app.use(function(req, res, next) {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, PUT, POST, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
    next();
  });

// Listen on port 3000
const server = app.listen(config.SERVER_URL.development.API_SERVER_PORT, () => {
    console.log('Server listening on port ' + config.SERVER_URL.development.API_SERVER_PORT);
});

//  Instruct the operating system to terminate the execution of the program
server.on('error', (err) => {
    console.log('Could not connect to the database. Exiting now...', err);
    process.exit(1);
});


// Default route setting
app.get('/', (req, res) => {
    res.json({"message": "Welcome to Angular 7 virtual-macchine CRUD on MEAN with nodejs an mysql"});
});

// Activate all possible routes for all REST endpoints and their CRUD operations 
const employeeRoute = require('./routes/employee.route.js');
app.use(config.CONFIG.API_BASE_URL.apiEmployeeUrl, employeeRoute);

// Find 404 and hand over to error handler
app.get('*', function(req, res){
    res.send('This is NOT a valid HTTP URL for API RESTful communication!', 404);
  });


//error handler
  app.use(function (err, req, res, next) {
    console.error(err.message); // Log error message in our server's console
  
    if (err.statusCode === 0) {
      res.status(500).send("Inactive server, please try again later.."); // Message for status code 0
    } else {
      if (!err.statusCode) err.statusCode = 500; // If err has no specified error code, set error code to 'Internal Server Error (500)'
      res.status(err.statusCode).send(err.message); // All other error cases
    }
  });


// Connecting to the MySql database
mysqlConfig.getDatabase();
