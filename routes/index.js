var express = require('express');
var router = express.Router();

// Display dashboard
router.get('/', function(req, res) {
    res.redirect('/meals');
});

module.exports = router;