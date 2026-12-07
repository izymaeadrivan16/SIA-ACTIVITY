const path = require('path');

exports.home = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/home.html'));
};

exports.about = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/about.html'));
};

exports.contact = (req, res) => {
    res.sendFile(path.join(__dirname, '../views/contact.html'));
};
