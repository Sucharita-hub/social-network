const express = require('express');
require('dotenv').config();
const configureDB = require('./config/db');
const comment = require('./controllers/comments');
const posts = require('./controllers/posts');
const users = require('./controllers/user-controller');
const userCltr = require('./controllers/user-controller');
const authenticate = require('./middleware/auth');
const validate = require('./middleware/validate');
const {userRegistervalidationSchema,  userloginvalidationSchema} = require('./validations/user-validate');
const port = process.env.PORT|| 3040;
const app = express();
configureDB();

app.post('/users/register', validate(userRegistervalidationSchema), userCltr.register);
app.post('/users/login', validate(userloginvalidationSchema), userCltr.login);

app.use(express.json());

app.listen(port, () => {
    console.log(`server running on http://localhost:${port}`);
})