const {internalStatusCode} = require("./constant");

const successResponse = (msg, data = {}) => {
    return {
      statusCode: internalStatusCode.SUCCESS,
      success: true,
      message: msg,
      data: data,
    };
  }
  
  const badRequest = (msg = "Bad Request", data = {}) => {
    return {
      statusCode: internalStatusCode.BAD_REQUEST,
      success: false,
      message: msg,
      data: data,
    };
  }
  
  const errorResponse = (msg, data) => {
    return {
      statusCode: internalStatusCode.BAD_REQUEST,
      success: false,
      message: "" + msg,
      data: data,
    };
  }
  const unAuthorized = (msg = "Unauthorized", data) => {
    return {
      statusCode: internalStatusCode.UNAUTHORIZED,
      success: false,
      message: msg,
      data: data,
    };
  }
  
  const notFound = (msg, data) => {
    return {
      statusCode: internalStatusCode.NOT_FOUND,
      success: false,
      message: msg,
      data: data,
    };
  }
  

  
  module.exports = {
    successResponse,
    badRequest,
    errorResponse,
    unAuthorized,
    notFound
  }