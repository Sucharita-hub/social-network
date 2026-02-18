const { message } = require("../../simple-server/user-auth-backend/app/validations/category-validations");
const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  const authHeader = req.headers('authorization');
  const token = authHeader && authHeader.split(' ')[1];
  
  if(!token) {
    return res.status(401).json({message: 'access denied. No token provided'});
  }
  try {
 const decoded = jwt.verify(token, 'yourSecretKey');
 req.user = decoded;
 next();
  } catch(err) {
    res.status(403).json({message: 'invalid token'});
  }
}
module.exports = authenticate;