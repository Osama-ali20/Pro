const express = require('express');
const bodyParser = require('body-parser');

const task1 = require('./routes/task1_getAllBooks');
const task2 = require('./routes/task2_getBookByISBN');
const task3 = require('./routes/task3_getBooksByAuthor');
const task4 = require('./routes/task4_getBooksByTitle');
const task5 = require('./routes/task5_getBookReviews');
const task6 = require('./routes/task6_registerUser');
const task7 = require('./routes/task7_loginUser');
const task8 = require('./routes/task8_addEditReview');
const task9 = require('./routes/task9_deleteReview');

const app = express();
app.use(bodyParser.json());

// روابط المهام
app.use('/books', task1);
app.use('/books', task2);
app.use('/books', task3);
app.use('/books', task4);
app.use('/books', task5);
app.use('/users', task6);
app.use('/users', task7);
app.use('/books', task8);
app.use('/books', task9);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));