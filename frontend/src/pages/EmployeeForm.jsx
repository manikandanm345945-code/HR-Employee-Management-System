import React, { useState } from "react";
import axios from "axios";
function EmployeeForm({ onEmployeeAdded }) {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    salary: "",
  });
  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
    };
    const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8085/api/employees", {
        ...employee,salary: Number(employee.salary),
    })
    .then(() => {
        alert("Employee Added successfully!");
        setEmployee({
            name: "",
            email: "",
            phone: "",
            designation: "",
            salary: "",
        });
        onEmployeeAdded();
    })
    .catch((error) => Window.alert("Error: " + error.message));
};
        return(
            <form onSubmit={handleSubmit}
            className="employee-form">
                <input name="name"
                placeholder="Name"
                value={employee.name}
                onChange={handleChange} required />
                <input name="email" type="email"
                placeholder="Email" value={employee.email}
                onChange={handleChange} required />
                <input name="phone"
                placeholder="Phone" value={employee.phone}
                onChange={handleChange} required />
                <input name="designation"
                placeholder="Designation" value={employee.designation}
                onChange={handleChange} required /> 
                <input name="salary" type="number" placeholder="Salary" value={employee.salary}
                onChange={handleChange} required />
                <button type="submit">Add Employee</button>
            </form>
        );
    }
    
export default EmployeeForm;