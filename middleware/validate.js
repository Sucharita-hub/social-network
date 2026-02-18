const { schema, message } = require("../../simple-server/user-auth-backend/app/validations/category-validations");

const validate = (schema) => {
    return(req, res, next) => {
        const {error} = schema.validate(req.body, {abortEarly: false});
        if(error) {
            return res.status(400).json({message: 'Validation failed', error: error.message});
        }
        next();
    };
};
module.exports = validate;