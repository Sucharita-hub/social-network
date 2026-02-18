const mongoose = require('mongoose');

const userSchema1 = new mongoose.Schema({
    name: {type: String, required: true},
    password: {type: String, required: true}
}, {timestamps: true});

const user1 = mongoose.model('user1', userSchema1);
module.exports = user1;