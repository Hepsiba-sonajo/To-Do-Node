
const taskService = require('./taskService');
const status = require('../helper/status');


async function createTask (req,res) {
    try{
        const inputBody = req.body;
        let result = await taskService.createTask(req,inputBody);
        console.log(result);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}

async function getTaskById (req,res) {
    try{
        const inputBody = req.query;
        let result = await taskService.getTaskById(inputBody);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}

async function getTasksByUserId (req,res) {
    try{
        const inputBody = req.query;
        let result = await taskService.getTasksByUserId(inputBody);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}

async function updateTask (req,res) {
    try{
        const inputBody = req.body;
        let result = await taskService.updateTask(inputBody);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}
async function deleteTask (req,res) {
    try{
        const inputBody = req.query;
        let result = await taskService.deleteTask(inputBody);
        return status.returnData(res, result);
    }
    catch(error) {
        console.log(error);
        return status.badRequest(res, error);
    }
}




module.exports = {
    createTask,
    getTaskById,
    updateTask,
    deleteTask,
    getTasksByUserId
}