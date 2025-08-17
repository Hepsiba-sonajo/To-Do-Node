const  internalStatus  = require("../helper/internalStatus");
const userModel = require("../models/userModel");
const logger = require("../helper/logger");
const bcrypt = require("bcryptjs");
const {isEmailValid, isPasswordValid} = require("./userValidation");
const middleware = require("../helper/middleware");




async function createUser(inputBody){
    try{
        // Validate email format
        if (!isEmailValid(inputBody.email)) {
            return internalStatus.errorResponse("Invalid email format");
        }

        // Validate password format
        if (!isPasswordValid(inputBody.password)) {
            return internalStatus.errorResponse("Password must be at least 8 characters long and include one uppercase letter, one lowercase letter, and one number");
        }


        //Encrypt user password
        let hashedPassword = await bcrypt.hash(inputBody.password, 10);
        inputBody.password = hashedPassword;
        const userResult = await userModel.create ({
            fullName : inputBody.fullName,
            email: inputBody.email,
            mobile: inputBody.mobile,
            password: hashedPassword,
            userStatus : "CREATED"
        });

        return internalStatus.successResponse("User Created Successfully" , userResult);

    }
    catch(error){
        logger.error(error)
         // Check for duplicate email error
         if (error.code === 11000 && error.keyPattern && error.keyPattern.email) {
            return internalStatus.errorResponse("Email already exists. Please try with another email", error);
        }
        // Check for duplicate mobile error
        if (error.code === 11000 && error.keyPattern && error.keyPattern.mobile) {
            return internalStatus.errorResponse("Mobile number already exists. Please try with another mobile number", error);
        }
       return  internalStatus.errorResponse("Error" , error);
    }
}


async function updateUser(inputBody){
    
try{
   // Validate email format
   if (!isEmailValid(inputBody.email)) {
    return internalStatus.errorResponse("Invalid email format");
}

    const userResult = await userModel.findOneAndUpdate(
        {
            _id: inputBody.userId
        },
        {
            fullName: inputBody.fullName,
            email: inputBody.email,
            mobile: inputBody.mobile,
            userStatus : "UPDATED"
        },
        {
            new: true
        }
    );
    if (!userResult) {
        return internalStatus.errorResponse("User with the provided email does not exist");
    }
    return internalStatus.successResponse("User Updated Successfully" , userResult);

}
catch(error){
    logger.error(error)
    return internalStatus.errorResponse("Error" , error);


}
}
async function getUserById(inputBody){
    try{
        const userResult = await userModel.findOne(
            {
                _id: inputBody.userId
            },
        );
        if (!userResult) {
            return internalStatus.errorResponse("User with the provided ID does not exist");
        }
        return internalStatus.successResponse("User Found Successfully" , userResult);
    
    }
    catch(error){
        logger.error(error)
        return internalStatus.errorResponse("Error" , error);
    
    
    }
}

async function loginUser(inputBody){
    try{
        const userResult = await userModel.findOne(
            {
                email: inputBody.email,
                
            },
        );
        console.log(userResult);
        if (!userResult) {
            return internalStatus.errorResponse("User with the provided email does not exist");
        }
        const isPasswordMatch = await bcrypt.compare(inputBody.password, userResult.password);
        if (!isPasswordMatch) {
            return internalStatus.errorResponse("Invalid Password");
        }

        let result = middleware.generateToken(userResult._id, userResult.email);
        console.log(result);
        userResult.token = result;  
        return internalStatus.successResponse("User Logged in Successfully" ,  result);
    
    }
    catch(error){
        logger.error(error)
        return internalStatus.errorResponse("Error" , error);
    
    
    }
}


async function forgotPassword(inputBody){
    try{
        // Validate email format
        if (!isEmailValid(inputBody.email)) {
            return internalStatus.errorResponse("Invalid email format");
        }
        const userResult = await userModel.findOne(
            {
                email: inputBody.email,
                _id: inputBody.userId
                
            },
        );
        if (!userResult) {
            return internalStatus.errorResponse("User with the provided email does not exist");
        }
        return internalStatus.successResponse("User Verified, Kindly change your Password." );
    
    }
    catch(error){
        logger.error(error)
        return internalStatus.errorResponse("Error" , error);
    
    
    }
}

async function resetPassword(inputBody){
    try{
        // Validate email format
        if (!isEmailValid(inputBody.email)) {
            return internalStatus.errorResponse("Invalid email format");
        }

        // Validate password format
        if (!isPasswordValid(inputBody.password)) {
            return internalStatus.errorResponse("Password must be at least 8 characters long and include one uppercase letter, one lowercase letter, and one number");
        }


        //Encrypt user password
        let hashedPassword = await bcrypt.hash(inputBody.password, 10);
        inputBody.password = hashedPassword;
        const userResult = await userModel.findOneAndUpdate(
            {
                email: inputBody.email,
                _id: inputBody.userId
                
            }, {
                password: inputBody.password
            }
        );
        if (!userResult) {
            return internalStatus.errorResponse("User with the provided email does not exist");
        }
        return internalStatus.successResponse("Password Reset Successfully." );
    
    }
    catch(error){
        logger.error(error)
        return internalStatus.errorResponse("Error" , error);
    
    
    }
}


module.exports = {
    createUser ,
    updateUser,
    loginUser,
    getUserById,
    forgotPassword,
    resetPassword
}