const {validationResult} = require('express-validator');
const Employee = require('../models/employee-model');


const createEmployeeControllre = async (req, res) => {
        console.log("employee creatred.");

        console.log("request", req.body);

        try {
            const data = req.body;

            if (data.name == "") {
                return res.status(400).json({ message: "name required", status: "false", data: null });
            }
            if (data.age == "") {
                return res.status(400).json({ message: "age required", status: "false", data: null });
            }
            if (data.mobileno == "") {
                return res.status(400).json({ message: "mobileno required", status: "false", data: null });
            }

            const record = await Employee.create(data);

            res.status(201).json({ message: "Employee Created.", status: "true", data: record });

        } catch (err) {

            return res.status(500).json({ message: "Server Error.", status: "false" });

        }
    };


    const retriveEmployeeControllre = async (req, res) => {

        try {
            console.log("employee Retrive.");
            const record = await Employee.find();

           return res.status(200).json({ message: "Employee Retrive.", status: "true", data: record});

        } catch (err) {

            return res.status(500).json({ message: "Server Error.", status: "false", data: null });

        }
    };

    const upadateEmployeeController = async (req, res) => {

    try {
        console.log("employee Updated.");

        const { id } = req.params;
        const data = req.body;

        const exist = await Employee.findById(id);

        if (!exist) {
            return res.status(404).json({ message: 'employee not found or deleted', status: false, data: null });
        }

        if (data.name == "") {
            return res.status(404).json({ message: 'Employee name not found', status: false, data: null });
        }
        if (data.age == "") {
            return res.status(404).json({ message: 'Employee age not found', status: false, data: null });
        }
        if (data.mobileno == "") {
            return res.status(404).json({ message: 'Employee monileno not found', status: false, data: null });
        }

        const record = await Employee.findOneAndReplace({_id:id}, data,{returnDocument:'after',runValidators:true})

        res.status(201).json({ message: 'Employee data created', status: true, data: record });

    } catch (error) {
        return res.status(500).json({ message: 'Server Error',status: false, data: null });
    }

}

const deleteEmployeeController = async (req, res) => {
    try {
        console.log("employee deleted.");

        const { id } = req.params;

        const exist = await Employee.findById(id);

        if (!exist) {
            return res.status(404).json({ message: 'data deleted.', status: false, data: null });
        }

        const record = await Employee.findByIdAndDelete(id);

        res.status(200).json({ message: 'employee data Deleted', status: true, data: record });


    } catch (error) {
        return res.status(500).json({ message: 'Server Error',status: false, data: null });
    }
}



module.exports = {createEmployeeControllre, retriveEmployeeControllre,upadateEmployeeController,deleteEmployeeController}; 