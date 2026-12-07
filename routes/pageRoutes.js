const express = require('express');
const router = express.Router();

const pageController = require('../controllers/pageController');
const databaseController = require('../controllers/databaseController');

router.get('/', pageController.home);
router.get('/about', pageController.about);
router.get('/contact', pageController.contact);
router.get('/database', databaseController.showVersion);

module.exports = router;
