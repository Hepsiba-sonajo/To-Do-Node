const status = require ("../helper/status");
const userService = require("./userService");


async function createUser (req,res) {
    try{
        const inputBody = req.body;
        let result = await userService.createUser(inputBody);
        console.log(result);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}

async function updateUser (req,res) {
    try{
        const inputBody = req.body; 
        let result = await userService.updateUser(inputBody);
        console.log(result);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}

async function loginUser (req,res) {
    try{
        const inputBody = req.body;
        let result = await userService.loginUser(inputBody);
        console.log(result);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}
async function getUserById (req,res) {
    try{
        const inputBody = req.query;
        let result = await userService.getUserById(inputBody);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}

async function forgotPassword (req,res) {
    try{
        const inputBody = req.body;
        let result = await userService.forgotPassword(inputBody);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}

async function resetPassword (req,res) {
    try{
        const inputBody = req.body;
        let result = await userService.resetPassword(inputBody);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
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











