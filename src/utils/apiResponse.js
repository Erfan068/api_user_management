class ApiResponse {
  constructor(statuscode, data, message = "success") {
    this.statuscode = statuscode;
    this.data = data;
    this.message = message;
    this.success = statuscode < 400; //if statuscode is less than 400, then success will be true, otherwise it will be false
  }
}
module.exports = ApiResponse;
