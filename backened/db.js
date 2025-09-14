const mongoose = require('mongoose');
const mongURL = 'mongodb://localhost:27017/';

const connectToMongo = () => {
    mongoose.connect(mongURL)
        .then(() => {
            console.log("Connected to MongoDB successfully!!");
        })
        .catch((err) => {
            console.log("Error connecting to MongoDB:", err);
        });
};

module.exports = connectToMongo;