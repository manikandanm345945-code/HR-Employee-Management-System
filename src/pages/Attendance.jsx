import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8086/api/attendance";

function Attendance() {
const [records, setRecords] = useState([]);
const [editId, setEditId] = useState(null);

const [attendance, setAttendance] = useState({
    employeeId: "",
    date: "",
    checkIn: "",
    checkOut: "",
    status: "Present"
});

const loadAttendance = () => {
    axios.get(API)
        .then(response => setRecords(response.data))
        .catch(error => console.error("Load Error:", error));
};

useEffect(() => {
    loadAttendance();
}, []);

const handleChange = (e) => {
    setAttendance({
        ...attendance,
        [e.target.name]: e.target.value
    });
};

const resetForm = () => {
    setAttendance({
        employeeId: "",
        date: "",
        checkIn: "",
        checkout: "",
        status: "Present"
    });
    setEditId(null);
};

const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
        ...attendance,
        employeeId: Number(attendance.employeeId)
    };

    const request = editId === null
        ? axios.post(API, data)
        : axios.put(`${API}/${editId}`, data);

    request
        .then(() => {
            alert(editId === null
                ? "Attendance Added Successfully!"
                : "Attendance Updated Successfully!");
            resetForm();
            loadAttendance();
        })
        .catch(error => console.error("Save Error:", error));
};

const handleEdit = (item) => {
    setAttendance({
        employeeId: item.employeeId,
        date: item.date,
        checkIn: item.checkIn,
        checkout: item.checkout,
        status: item.status
    });
    setEditId(item.id);
};

const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this record?")) {
        axios.delete(`${API}/${id}`)
            .then(() => {
                alert("Attendance Deleted Successfully!");
                loadAttendance();
            })
            .catch(error => console.error("Delete Error:", error));
    }
};

return (
    <div className="attendance-page">

        <h2>Attendance Management</h2>
        <p>Manage employee attendance records</p>

        <form className="employee-form" onSubmit={handleSubmit}>

            <input
                type="number"
                name="employeeId"
                placeholder="Employee ID"
                value={attendance.employeeId}
                onChange={handleChange}
                required
            />

            <input
                type="date"
                name="date"
                value={attendance.date}
                onChange={handleChange}
                required
            />

            <input
                type="time"
                name="checkIn"
                value={attendance.checkIn}
                onChange={handleChange}
                required
            />

            <input
                type="time"
                name="checkout"
                value={attendance.checkout}
                onChange={handleChange}
                required
            />

            <select
                name="status"
                value={attendance.status}
                onChange={handleChange}
            >
                <option value="Present">Present</option>
                <option value="Absent">Absent</option>
                <option value="Late">Late</option>
            </select>

            <button type="submit">
                {editId === null ? "Add Attendance" : "Update Attendance"}
            </button>

            {editId !== null && (
                <button type="button" onClick={resetForm}>
                    Cancel
                </button>
            )}

        </form>

        <h3>Attendance Records</h3>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Employee ID</th>
                    <th>Date</th>
                    <th>Check In</th>
                    <th>Check Out</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {records.map(item => (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.employeeId}</td>
                        <td>{item.date}</td>
                        <td>{item.checkIn}</td>
                        <td>{item.checkout}</td>
                        <td>{item.status}</td>
                        <td>
                            <button onClick={() => handleEdit(item)}>
                                Edit
                            </button>
                            <button onClick={() => handleDelete(item.id)}>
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

export default Attendance;