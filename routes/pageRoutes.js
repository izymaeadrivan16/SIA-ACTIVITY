const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../screens/home.html'));
});

router.get('/about', (req, res) => {
    res.sendFile(path.join(__dirname, '../screens/about.html'));
});

router.get('/contact', (req, res) => {
    res.sendFile(path.join(__dirname, '../screens/contact.html'));
});

module.exports = router;
