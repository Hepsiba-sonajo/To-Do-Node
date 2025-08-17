const express = require ("express");
const middleware = require ("../helper/middleware");
const userController = require ("./userController");

const userAuthRouter = express.Router();
const userNoAuthRouter = express.Router();



userAuthRouter.use(middleware.validateToken);


userNoAuthRouter.post ("/createUser", userController.createUser);
userNoAuthRouter.post ("/loginUser", userController.loginUser);




userAuthRouter.post ("/updateUser", userController.updateUser);
userAuthRouter.get ("/getUserById", userController.getUserById);
userAuthRouter.post ("/forgotPassword", userController.forgotPassword);
userAuthRouter.post ("/resetPassword", userController.resetPassword);




module.exports = {
    userNoAuthRouter ,
    userAuthRouter
}