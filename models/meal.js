var mongoose = require('mongoose');

// Define meal structure
var mealSchema = new mongoose.Schema({
            mealName: {
        type: String,
        required: true,
        trim: true,
        minlength: [2, 'Meal name must be at least 2 characters'],
        maxlength: [50, 'Meal name cannot exceed 50 characters']
    },
    category: {
        type: String,
        required: true,
        enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack']
    },
    calories: {
    type: Number,
    required: true,
    min: 0,
    max: 10000
    },

    protein: {
        type: Number,
        required: true,
        min: 0,
        max: 1000
    },

    carbohydrates: {
        type: Number,
        required: true,
        min: 0,
        max: 1000
    },

    fat: {
        type: Number,
        required: true,
        min: 0,
        max: 1000
    },
    dateConsumed: {
        type: Date,
        required: true
    }
});

// Export meal model
var Meal = mongoose.model('Meal', mealSchema);

module.exports = Meal;