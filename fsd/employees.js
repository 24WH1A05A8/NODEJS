
const express = require('express');
const app = express();

app.use(express.json());

// Employee data
let employees = [
    { id: 101, name: 'John', age: 30, department: 'HR' },
    { id: 102, name: 'Jane', age: 25, department: 'Finance' },
    { id: 103, name: 'Mike', age: 35, department: 'IT' }
];

// HOME ROUTE
app.get('/', (req, res) => {
    res.send('Employee API Server is Running!');
});

// 1. GET - Read all employees
app.get('/employees', (req, res) => {
    res.status(200).json(employees);
});

// 2. GET - Read employee by ID
app.get('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: 'Employee not found'
        });
    }

    res.status(200).json(employee);
});

// 3. POST - Add new employee
app.post('/employees', (req, res) => {
    const newEmployee = req.body;

    if (!newEmployee.id || !newEmployee.name ||
        !newEmployee.age || !newEmployee.department) {
        return res.status(400).json({
            message: 'Please provide all employee details'
        });
    }

    const exists = employees.find(
        emp => emp.id === Number(newEmployee.id)
    );

    if (exists) {
        return res.status(409).json({
            message: 'Employee ID already exists'
        });
    }

    newEmployee.id = Number(newEmployee.id);
    employees.push(newEmployee);

    res.status(201).json({
        message: 'Employee added successfully',
        employee: newEmployee
    });
});

// 4. PUT - Update employee
app.put('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: 'Employee not found'
        });
    }

    employee.name = req.body.name ?? employee.name;
    employee.age = req.body.age ?? employee.age;
    employee.department = req.body.department ?? employee.department;

    res.status(200).json({
        message: 'Employee updated successfully',
        employee: employee
    });
});

// 5. DELETE - Delete employee
app.delete('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Employee not found'
        });
    }

    const deletedEmployee = employees.splice(index, 1);

    res.status(200).json({
        message: 'Employee deleted successfully',
        employee: deletedEmployee[0]
    });
});
// 5. PATCH - Partially update employee
app.patch('/employees/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: 'Employee not found'
        });
    }

    employee.name = req.body.name ?? employee.name;
    employee.age = req.body.age ?? employee.age;
    employee.department = req.body.department ?? employee.department;

    res.status(200).json({
        message: 'Employee partially updated successfully',
        employee: employee
    });
});
// START SERVER - PORT 3000
app.listen(3001, () => {
    console.log('Employee API Server is Running!');
    console.log('URL: http://localhost:3001');
});
