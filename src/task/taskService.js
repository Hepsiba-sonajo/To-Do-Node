const Task = require('../models/taskModel');
const User = require('../models/userModel'); 
const  internalStatus  = require("../helper/internalStatus");
const logger = require("../helper/logger");
const mongoose = require('mongoose');
const moment = require('moment');


async function createTask(req,inputBody) {
    try {
        console.log("Input Body:", inputBody);

        if(!inputBody.taskName || !inputBody.dueDate  || !inputBody.userId)
            {
            return internalStatus.errorResponse("All fields are required");
            }
        // Extract userId from the token
        const tokenUserId = req.userId;
        console.log(tokenUserId,"tokenUserId");
        // Check if the user exists in the database
        const user = await
        User.findOne({  _id: tokenUserId });
        if (!user) { 
            return internalStatus.errorResponse("User with the provided ID does not exist");
        }     
      
        // Ensure userId from input matches userId from token
        if (inputBody.userId !== tokenUserId) {
            return internalStatus.errorResponse("User ID does not match the token user ID");
        }
        
         // Ensure dueDate is a valid Date object using moment
         const dueDate = moment(inputBody.dueDate, moment.ISO_8601, true);
        if (!dueDate.isValid()) {
            return internalStatus.errorResponse("Invalid due date format");
        }
          

        // Ensure userId is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(inputBody.userId)) {
            return internalStatus.errorResponse("Invalid user ID format");
        }

        const taskResult = await Task.create({
            taskName: inputBody.taskName,   
            dueDate: dueDate.toDate(),
            userId: inputBody.userId
        });

        return internalStatus.successResponse("Task Created Successfully", taskResult);
    } catch (error) {
        logger.error(error);
        if (error.name === "ValidationError") {
            return internalStatus.errorResponse("Error", error);
        }
        
        return internalStatus.errorResponse("Error", error);
    }
}


async function getTaskById(inputBody){
    try{
        const taskResult = await Task.findOne(
            {
                _id: inputBody.taskId
            },
        );
        if (!taskResult) {
            return internalStatus.errorResponse("Task with the provided ID does not exist");
        }
        return internalStatus.successResponse("Task Found Successfully" , taskResult);
    
    }
    catch(error){
        logger.error(error)
        return internalStatus.errorResponse("Error" , error);
    }
}


async function updateTask(inputBody){ 
    try{
        const taskResult = await Task.findOneAndUpdate(
            {
                _id: inputBody.taskId
            },
            {
                taskName: inputBody.taskName,
                dueDate: inputBody.dueDate,
                status: inputBody.status,
                priority: inputBody.priority
            },
            {
                new: true
            }
        );
        if (!taskResult) {
            return internalStatus.errorResponse("Task with the provided ID does not exist");
        }
        return internalStatus.successResponse("Task Updated Successfully" , taskResult);
    }
    catch(error){
        logger.error(error)
        return internalStatus.errorResponse("Error" , error);
    }
}   

async function deleteTask(inputBody){
    try{  
        const taskResult = await Task.findOneAndDelete(
            {
                _id: inputBody.taskId
            }
        );
        if (!taskResult) {
            return internalStatus.errorResponse("Task with the provided ID does not exist");
        }
        return internalStatus.successResponse("Task Deleted Successfully" , taskResult);
    }
    catch(error){
        logger.error(error)
        return internalStatus.errorResponse("Error" , error);
    }
}


async function getTasksByUserId(inputBody){
    try{
        const taskResult = await Task.find(
            {
                userId: inputBody.userId
            }
        );
        if (!taskResult) {
            return internalStatus.errorResponse("Task with the provided ID does not exist");
        }
        if (taskResult.length === 0) {
            return internalStatus.errorResponse("No tasks found for the provided user ID");
        }
        return internalStatus.successResponse("Task Found Successfully" , taskResult);
    }
    catch(error){
        logger.error(error)
        return internalStatus.errorResponse("Error" , error);
    }
}


module.exports = {
    createTask,
    getTaskById,
    updateTask,
    deleteTask,
    getTasksByUserId
    
}