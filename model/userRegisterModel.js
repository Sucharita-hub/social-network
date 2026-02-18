const mongoose = require('mongoose');
const { required } = require('../../simple-server/user-auth-backend/app/validations/category-validations');

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true},
    password: {type: String, required: true}
}, {timestamps: true});

const user = mongoose.model('user', userSchema);
module.exports = user;