import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8086/api/departments";

function Department() {
const [departments, setDepartments] = useState([]);
const [editId, setEditId] = useState(null);

const [department, setDepartment] = useState({
    department: "",
    description: ""
});

const loadDepartments = () => {
    axios.get(API)
        .then(response => setDepartments(response.data))
        .catch(error => console.error("Load Error:", error));
};

useEffect(() => {
    loadDepartments();
}, []);

const handleChange = (e) => {
    setDepartment({
        ...department,
        [e.target.name]: e.target.value
    });
};

const resetForm = () => {
    setDepartment({
        department: "",
        description: ""
    });
    setEditId(null);
};

const handleSubmit = (e) => {
    e.preventDefault();

    const request = editId === null
        ? axios.post(API, department)
        : axios.put(`${API}/${editId}`, department);

    request
        .then(() => {
            alert(editId === null
                ? "Department Added Successfully!"
                : "Department Updated Successfully!");
            resetForm();
            loadDepartments();
        })
        .catch(error => console.error("Save Error:", error));
};

const handleEdit = (item) => {
    setDepartment({
        department: item.department,
        description: item.description
    });
    setEditId(item.id);
};

const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
        axios.delete(`${API}/${id}`)
            .then(() => {
                alert("Department Deleted Successfully!");
                loadDepartments();
            })
            .catch(error => console.error("Delete Error:", error));
    }
};

return (
    <div className="department-page">
        <h2>Department Management</h2>
        <p>Manage your company departments</p>

        <form className="employee-form" onSubmit={handleSubmit}>
            <input
                name="department"
                placeholder="Department Name"
                value={department.department}
                onChange={handleChange}
                required
            />

            <input
                name="description"
                placeholder="Department Description"
                value={department.description}
                onChange={handleChange}
                required
            />

            <button type="submit">
                {editId === null ? "Add Department" : "Update Department"}
            </button>

            {editId !== null && (
                <button type="button" onClick={resetForm}>
                    Cancel
                </button>
            )}
        </form>

        <h3>Department List</h3>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Department Name</th>
                    <th>Description</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {departments.map(item => (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.department}</td>
                        <td>{item.description}</td>
                        <td>
                            <button onClick={() => handleEdit(item)}>Edit</button>
                            <button onClick={() => handleDelete(item.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
);

}

export default Department;