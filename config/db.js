const mongoose = require('mongoose');
require('dotenv').config();

async function configureDB() {
    try {
      await mongoose.connect(process.env.DB_URL);
      console.log('connected to db');
    } catch(err) {
        console.log('Error connecting to db', err.message);
    }
}


module.exports = configureDB;