var express = require('express');
var router = express.Router();

var Meal = require('../models/meal');
console.log('Imported file:', require.resolve('../models/meal'));
console.log('Imported Meal:', Meal);

// Display all meals

router.get('/', async function(req, res) {
    try {
        var meals = await Meal.find();

        res.render('meals/dashboard', {
            title: 'Macro Tracker',
            meals: meals
        });

    } catch (err) {
        console.log('Dashboard error:', err);
        res.status(500).send('Error retrieving meals');
    }
});
// Display add meal form
router.get('/add', function(req, res) {
    res.render('meals/add', {
        title: 'Add Meal'
    });
});
module.exports = router;