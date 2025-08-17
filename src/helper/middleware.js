const jwt = require('jsonwebtoken');
const {config} = require("./config");
const status = require("./status");

const generateToken = (userId, email) => {
    const token = jwt.sign({ _id: userId, email: email }, config.TOKEN_SECRET_KEY, {
        expiresIn: config.TOKEN_EXPIRY// expires in 24 hours
    });
    return token;
};

function validateToken(req, res, next) {
    const urlName = req.path;
    console.log("urlName", urlName);
    try {
        console.log("req.headers", req.headers);
    let jwtToken = req.headers["authorization"];
    console.log("jwtToken", jwtToken);
    if (!jwtToken) {
        return status.unAuthorized(res, "Token is required");
        
    }
        
                const value = jwt.verify(jwtToken, config.TOKEN_SECRET_KEY);
                  
                  req.email= value.email.toLowerCase();
                  req.userId = value._id;
                 
                  next();
            
        }
    catch(error){
              console.log(error);
                return status.unAuthorized(res, "Invalid Token");
        }
         
    }
    

    


module.exports = {
    generateToken,
    validateToken}
