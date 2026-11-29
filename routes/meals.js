var express = require('express');
var router = express.Router();

var Meal = require('../models/meal');

// Display dashboard
router.get('/', async function(req, res) {
    try {
        var meals = await Meal.find();

        var today = new Date();
        today.setHours(0, 0, 0, 0);

        var tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        var totals = {
            calories: 0,
            protein: 0,
            carbohydrates: 0,
            fat: 0
        };

        meals.forEach(function(meal) {
            if (meal.dateConsumed >= today &&
                meal.dateConsumed < tomorrow) {

                totals.calories += meal.calories;
                totals.protein += meal.protein;
                totals.carbohydrates += meal.carbohydrates;
                totals.fat += meal.fat;
            }
        });

        res.render('meals/dashboard', {
            title: 'Macro Tracker',
            meals: meals,
            totals: totals
        });

    } catch (err) {
    console.log('Dashboard error:', err.message);
    console.log(err.stack);
    res.status(500).send(err.message);
}
});

// Save a new meal
router.post('/add', async function(req, res) {
    try {
        var newMeal = new Meal({
            mealName: req.body.mealName,
            category: req.body.category,
            calories: req.body.calories,
            protein: req.body.protein,
            carbohydrates: req.body.carbohydrates,
            fat: req.body.fat,
            dateConsumed: req.body.dateConsumed
        });

        await newMeal.save();

        res.redirect('/meals');

    } catch (err) {
        console.log('Error saving meal:', err);
        res.status(500).send('Error saving meal. Please try again.');
    }
});

// Display add meal form
router.get('/add', function(req, res) {
    res.render('meals/add', {
        title: 'Add Meal'
    });
});

module.exports = router;