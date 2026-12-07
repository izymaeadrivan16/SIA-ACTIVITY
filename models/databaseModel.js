const db = require('../config/db');

function getDatabaseVersion(callback) {
    db.query('SELECT VERSION() AS version', callback);
}

module.exports = { getDatabaseVersion };
