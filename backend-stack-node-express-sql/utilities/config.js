/*let environment = "dev";

let serverURL = {
    "dev": {
        "NODE_SERVER": "http://localhost",
        "NODE_SERVER_PORT": "3000",
        "MYSQL_HOST": "localhost",
        "MYSQL_USER": "root",
        "MYSQL_PASSWORD": "password",
        "MYSQL_DATABASE": "empsql"

    }
}

let config = {
    "DB_URL_MYSQL": {
        "host": `${serverURL[environment].MYSQL_HOST}`,
        "user": `${serverURL[environment].MYSQL_USER}`,
        "password": `${serverURL[environment].MYSQL_PASSWORD}`,
        "database": `${serverURL[environment].MYSQL_DATABASE}`

    },
    "NODE_SERVER_PORT": {
        "port": `${serverURL[environment].NODE_SERVER_PORT}`
    },
    "NODE_SERVER_URL": {
        "url": `${serverURL[environment].NODE_SERVER}`
    }
}

module.exports = {
    config: config,
    serverURL: serverURL
}*/



let currentEnvironment = "development";

const SERVER_URL = {
    "development": {
        "API_SERVER": "http://localhost",
        "API_SERVER_PORT": "3000",
        "DB_HOST": "localhost",
        "DB_USER": "root",
        "DB_PASSWORD": "password",
        "DB_DATABASE": "empsql"
    }
}

const CONFIG = {
    "DB_URL": {
        "host": `${SERVER_URL[currentEnvironment].DB_HOST}`,
        "user": `${SERVER_URL[currentEnvironment].DB_USER}`,
        "password": `${SERVER_URL[currentEnvironment].DB_PASSWORD}`,
        "database": `${SERVER_URL[currentEnvironment].DB_DATABASE}`
    },
    "API_SERVER_PORT": {
        "port": `${SERVER_URL[currentEnvironment].API_SERVER_PORT}`
    },
    "API_SERVER_URL": {
        "url": `${SERVER_URL[currentEnvironment].API_SERVER}`
    },
    "API_BASE_URL": {
        "apiEmployeeUrl": '/employee'
    }
}

module.exports = {
    CONFIG: CONFIG,
    SERVER_URL: SERVER_URL
}

