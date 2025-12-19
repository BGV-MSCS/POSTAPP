// console.log(require('crypto').randomBytes(64).toString('hex'));
const dotenv = require('dotenv');
const jwt = require("jsonwebtoken");
dotenv.config();

function generateToken(uid){
   return jwt.sign({uid}, process.env.JWT_SECRET_TOKEN,{expiresIn: '1h'});
}

function verifyUser(token){
    try{
        return jwt.verify(token, process.env.JWT_SECRET_TOKEN);
    }catch(error){ 
        return error;
    }
    
};

module.exports = {generateToken , verifyUser}