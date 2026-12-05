import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Employee.css";

const API = "http://localhost:8086/api/employees";

function Employee() {
const [employees, setEmployees] = useState([]);

const [employee, setEmployee] = useState({
    name: "",
    email: "",
    phone: "",
    designation: "",
    salary: ""
});

const [editId, setEditId] = useState(null);

const loadEmployees = () => {
    axios.get(API)
        .then(response => setEmployees(response.data))
        .catch(error => console.error("Load Error:", error));
};

useEffect(() => {
    loadEmployees();
}, []);

const handleChange = (e) => {
    setEmployee({
        ...employee,
        [e.target.name]: e.target.value
    });
};

const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
        ...employee,
        salary: Number(employee.salary)
    };

    if (editId === null) {
        axios.post(API, data)
            .then(() => {
                alert("Employee Added Successfully!");
                resetForm();
                loadEmployees();
            })
            .catch(error => console.error("Add Error:", error));
    } else {
        axios.put(`${API}/${editId}`, data)
            .then(() => {
                alert("Employee Updated Successfully!");
                resetForm();
                loadEmployees();
            })
            .catch(error => console.error("Update Error:", error));
    }
};

const handleEdit = (emp) => {
    setEmployee({
        name: emp.name || "",
        email: emp.email || "",
        phone: emp.phone || "",
        designation: emp.designation || "",
        salary: emp.salary || ""
    });

    setEditId(emp.id);
};

const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
        axios.delete(`${API}/${id}`)
            .then(() => {
                alert("Employee Deleted Successfully!");
                loadEmployees();
            })
            .catch(error => console.error("Delete Error:", error));
    }
};

const resetForm = () => {
    setEmployee({
        name: "",
        email: "",
        phone: "",
        designation: "",
        salary: ""
    });
    setEditId(null);
};

return (
    <div className="employee-page">

        <h2>Employee Management</h2>
        <p>Manage your employee information</p>

        <form className="employee-form" onSubmit={handleSubmit}>

            <input
                name="name"
                placeholder="Employee Name"
                value={employee.name}
                onChange={handleChange}
                required
            />

            <input
                name="email"
                type="email"
                placeholder="Email"
                value={employee.email}
                onChange={handleChange}
                required
            />

            <input
                name="phone"
                placeholder="Phone Number"
                value={employee.phone}
                onChange={handleChange}
                required
            />

            <input
                name="designation"
                placeholder="Designation"
                value={employee.designation}
                onChange={handleChange}
                required
            />

            <input
                name="salary"
                type="number"
                placeholder="Salary"
                value={employee.salary}
                onChange={handleChange}
                required
            />

            <button type="submit">
                {editId === null ? "Add Employee" : "Update Employee"}
            </button>

            {editId !== null && (
                <button type="button" onClick={resetForm}>
                    Cancel
                </button>
            )}

        </form>

        <h3>Employee List</h3>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Designation</th>
                    <th>Salary</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {employees.map(emp => (
                    <tr key={emp.id}>
                        <td>{emp.id}</td>
                        <td>{emp.name}</td>
                        <td>{emp.email}</td>
                        <td>{emp.phone}</td>
                        <td>{emp.designation}</td>
                        <td>{emp.salary}</td>
                        <td>
                            <button onClick={() => handleEdit(emp)}>
                                Edit
                            </button>

                            <button onClick={() => handleDelete(emp.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

    </div>
);

}

export default Employee;