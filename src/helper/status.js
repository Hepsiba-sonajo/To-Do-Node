const constants = require("./constant");

const successResponse = (res, msg, data = {}) => {
  let result = {
		statusCode: constants.httpStatus.SUCCESS,
		message: msg,
    data : data
	};
	return toJson(res, result);
  }
    
  const badRequest = (res, msg, data) => {
    let result = {
      statusCode: constants.httpStatus.BAD_REQUEST,
      message: msg,
      data: data,
    };  
    return toJson(res, result);
  }

  const unAuthorized = (res, msg = "Unauthorized", data) => {
    let result = {
      statusCode: constants.httpStatus.UNAUTHORIZED,
      message: msg,
      data: data
    };
    return toJson(res, result);
  }
  
  const notFound = (res, msg, data) => {
    let result = {
      statusCode: constants.httpStatus.NOT_FOUND,
      message: msg,
      data: data
    };
    return toJson(res, result);
  }
  
  const toJson = (res, result) => {
    return res.status(result.statusCode).json(result);
  }
  

  function returnData(res, result){

    switch(result.statusCode){
      case constants.internalStatusCode.SUCCESS:
        return successResponse(res, result.message, result.data);
      case constants.internalStatusCode.BAD_REQUEST:
        return badRequest(res, result.message, result.data);
      case constants.internalStatusCode.UNAUTHORIZED:
        return unAuthorized(res, result.message, result.dataa);
      case constants.internalStatusCode.NOT_FOUND:
        return notFound(res, result.message, result.data);
      default:
        return badRequest(res, result.message, result.data);
    }

  }

  module.exports = {
    successResponse,
    badRequest,
    unAuthorized,
    notFound,
    toJson,
    returnData
  }