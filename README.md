# Macro Tracker

## Project Description

Macro Tracker is a web application developed using Node.js, Express.js, MongoDB, Mongoose, and EJS. The purpose of the application is to allow users to record their meals and monitor their daily nutritional intake.

Users can keep track of the calories, protein, carbohydrates, and fat in their meals. The application also provides a dashboard where users can view their recorded meals and daily nutritional totals.

## Application Features

The application includes the following features:

- **Dashboard:** Displays recorded meals and daily nutritional totals.
- **Add Meals:** Allows users to enter meal information, including its name, category, nutritional values, and date consumed.
- **View Meals:** Displays a list of recorded meals stored in the database.
- **Edit Meals:** Allows users to update information about previously recorded meals.
- **Delete Meals:** Allows users to remove meals, with a confirmation message before deletion.
- **Nutritional Tracking:** Keeps track of calories, protein, carbohydrates, and fat.
- **Input Validation:** Checks submitted information to prevent invalid entries.
- **Input Sanitization:** Removes unwanted HTML from submitted meal names.

## Technologies Used

- **Node.js:** JavaScript runtime used to run the application.
- **Express.js:** Web framework used to handle routes and application logic.
- **MongoDB Atlas:** Cloud database used to store meal information.
- **Mongoose:** Used to define the meal data structure and communicate with MongoDB.
- **EJS:** Templating engine used to generate the application's web pages.
- **Bootstrap 5:** Used to style and structure the application's interface.
- **HTML, CSS, and JavaScript:** Used to build and customize the website.

## Database

MongoDB Atlas is used to store all meal records. Each meal contains a name, category, calories, protein, carbohydrates, fat, and date consumed.

Mongoose is used to create the Meal model and apply validation rules to the stored information.

## Security

The application includes several security measures:

- Database credentials are stored in a `.env` file.
- `.gitignore` prevents the `.env` file and `node_modules` folder from being uploaded to GitHub.
- Mongoose validation checks submitted meal information.
- Input sanitization removes unwanted HTML from meal names.
- Error handling is included in database operations.

## Stylesheet Sources

The application uses third-party stylesheets from:

- Bootstrap 5 – getbootstrap.com
- Font Awesome 6 – fontawesome.com

Additional custom CSS is used to customize the appearance of the application.

## Running the Application Locally

To run the application on your computer:

1. Clone the GitHub repository.
2. Open the project folder in your terminal.
3. Install the required dependencies:

   ```bash
   npm install
   ```

4. Create a `.env` file in the root directory and add your MongoDB connection string:

   ```text
   MONGODB_URI=your_mongodb_connection_string
   ```

5. Start the application:

   ```bash
   npm start
   ```

6. Open your browser and visit:

   ```text
   http://localhost:3000
   ```

## Live Application

The application is hosted on Render:

https://assignment3aidenduncan.onrender.com

## Author

Aiden Duncan
