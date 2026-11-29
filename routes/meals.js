var express = require('express');
var router = express.Router();

var Meal = require('../models/meal');
var sanitizeHtml = require('sanitize-html');

// Display dashboard
router.get('/', async function(req, res) {
    try {
        var meals = await Meal.find();
        meals.forEach(function(meal) {
        console.log('Meal:', meal.mealName);
        console.log('Date:', meal.dateConsumed);
    });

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
// Save a new meal
router.post('/add', async function(req, res) {
    try {
                var newMeal = new Meal({
                    mealName: sanitizeHtml(req.body.mealName, {
            allowedTags: [],
            allowedAttributes: {}
}),
            category: req.body.category,
            calories: req.body.calories,
            protein: req.body.protein,
            carbohydrates: req.body.carbohydrates,
            fat: req.body.fat,
            dateConsumed: new Date(req.body.dateConsumed + 'T12:00:00')
        });

        await newMeal.save();

        res.redirect('/meals');

    } catch (err) {
        console.log('Error saving meal:', err.message);

        res.render('meals/add', {
            title: 'Add Meal',
            error: err.message
        });
    }
});
    

// Display add meal form
router.get('/add', function(req, res) {
    res.render('meals/add', {
        title: 'Add Meal'
    });
});
// Display edit meal form
router.get('/:id/edit', async function(req, res) {
    try {
        var meal = await Meal.findById(req.params.id);

        console.log('Meal ID:', req.params.id);
        console.log('Meal found:', meal);

        if (!meal) {
            return res.status(404).send('Meal not found');
        }

        res.render('meals/edit', {
            title: 'Edit Meal',
            meal: meal
        });

    } catch (err) {
        console.log('Error finding meal:', err);
        res.status(500).send('Error loading meal');
    }
});

// Update existing meal
router.post('/:id/edit', async function(req, res) {
    try {
        await Meal.findByIdAndUpdate(req.params.id, {
                mealName: sanitizeHtml(req.body.mealName, {
        allowedTags: [],
        allowedAttributes: {}
}),
            category: req.body.category,
            calories: req.body.calories,
            protein: req.body.protein,
            carbohydrates: req.body.carbohydrates,
            fat: req.body.fat,
            dateConsumed: new Date(req.body.dateConsumed + 'T12:00:00')
        }, {
            runValidators: true
        });

        res.redirect('/meals');

    } catch (err) {
    console.log('Error updating meal:', err.message);

    res.status(400).send(err.message);
    }
});
// Delete a meal
router.post('/:id/delete', async function(req, res) {
    console.log('DELETE ROUTE REACHED');
    try {
        await Meal.findByIdAndDelete(req.params.id);

        res.redirect('/meals');

    } catch (err) {
        console.log('Error deleting meal:', err);
        res.status(500).send('Error deleting meal');
    }
});
module.exports = router;