const mysql = require('mysql2')

const connection = mysql.createConnection({
        host: 'localhost',
        user: 'zaid',
        password: 'password',
        database: 'node_auth'
})

module.exports = connection.promise();