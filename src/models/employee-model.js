
const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema ({
    name : {
        type:String,
        required:true
    },
    age : {
        type:Number,
        required:true
    },
    mobileno : {
        type:Number,
        required:true
    }
})

const Employee = mongoose.model('employee',employeeSchema);

module.exports = Employee;