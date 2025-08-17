const express = require ("express");
const middleware = require ("../helper/middleware");
const taskController = require ("./taskController");


const taskRouter = express.Router();

taskRouter.use(middleware.validateToken);

taskRouter.post ("/createTask", taskController.createTask);
taskRouter.get ("/getTaskById", taskController.getTaskById);
taskRouter.get ("/getTasksByUserId", taskController.getTasksByUserId);
taskRouter.post ("/updateTask", taskController.updateTask);
taskRouter.delete ("/deleteTask", taskController.deleteTask);







module.exports = {
    taskRouter
}

