const userLogin = require('../model/userLoginModel');
const userRegister = require('../model/userRegisterModel');
const bcruptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const {userRegistervalidationSchema, userloginvalidationSchema} = require('../validations/user-validate');