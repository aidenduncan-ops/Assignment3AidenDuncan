var mongoose = require('mongoose');

// Define meal structure
var mealSchema = new mongoose.Schema({
    mealName: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    calories: {
        type: Number,
        required: true,
        min: 0
    },
    protein: {
        type: Number,
        required: true,
        min: 0
    },
    carbohydrates: {
        type: Number,
        required: true,
        min: 0
    },
    fat: {
        type: Number,
        required: true,
        min: 0
    },
    dateConsumed: {
        type: Date,
        required: true
    }
});

// Export meal model
var Meal = mongoose.model('Meal', mealSchema);

module.exports = Meal;