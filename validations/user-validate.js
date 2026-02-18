const Joi = require('joi');

const userRegistervalidationSchema = Joi.object({
    username: Joi.string().trim().required().min(4).max(64),
    email: Joi.string().trim().email().required(),
    password: Joi.string().trim().required().min(8).max(128)
});

const userloginvalidationSchema = Joi.object({
    email: Joi.string().trim().email().required().lowercase(),
    password: Joi.string().trim().required().min(8).max(128) 
});

module.exports = {
     userRegistervalidationSchema,
     userloginvalidationSchema
};