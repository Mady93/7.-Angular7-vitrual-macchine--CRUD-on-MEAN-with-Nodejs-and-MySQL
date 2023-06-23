let statusCode = {
    FOUR_ZERO_ONE: 401,
    FOUR_ZERO_THREE: 403,
    FOUR_ZERO_FOUR: 404,
    FIVE_ZERO_ZERO: 500,
    ONE_ZERO_ZERO: 100,
    TWO_ZERO_ONE: 201
};

let statusMessage = {
    UNAUTHORIZED: 'Access to the requested resource requires valid authentication credentials',
    INTERNAL_SERVER_ERROR: 'Internal server error',
    DATA_UPDATED: 'Data updated successfuly',
    DATA_CREATED: 'Data created successfuly',
    DELETE_DATA: 'Delete data successfuly',
    EMPL_WITH_PHONE_EXIST: 'There\'s still an employee in this database with the same phone number',
    EMPL_WITH_EMAIL_EXIST: 'There\'s still an employee in this database with the same email address',
    EMPL_BOUTH_EXIST: 'The email address and phone number have already been associated with another employee',
    EMPL_ID_NOT_FOUND: 'There is no employee associated with this ID',
    EMPLOYEES_NOT_FOUND: 'Emplty table, no employees found'
};

module.exports = {
    statusCode: statusCode,
    statusMessage: statusMessage
}