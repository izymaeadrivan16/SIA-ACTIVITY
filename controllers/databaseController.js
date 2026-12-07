const databaseModel = require('../models/databaseModel');

exports.showVersion = (req, res) => {
    databaseModel.getDatabaseVersion((err, results) => {
        if (err) {
            return res.status(500).send('Database query failed');
        }

        res.json(results[0]);
    });
};
