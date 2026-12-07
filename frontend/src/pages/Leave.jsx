import React, { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:8086/api/leaves";

function Leave() {
const [leaves, setLeaves] = useState([]);
const [editId, setEditId] = useState(null);

const [leave, setLeave] = useState({
    employeeId: "",
    fromDate: "",
    toDate: "",
    reason: "",
    status: "Pending"
});

const loadLeaves = () => {
    axios.get(API)
        .then(response => setLeaves(response.data))
        .catch(error => console.error("Load Error:", error));
};

useEffect(() => {
    loadLeaves();
}, []);

const handleChange = (e) => {
    setLeave({
        ...leave,
        [e.target.name]: e.target.value
    });
};

const resetForm = () => {
    setLeave({
        employeeId: "",
        fromDate: "",
        toDate: "",
        reason: "",
        status: "Pending"
    });
    setEditId(null);
};

const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
        ...leave,
        employeeId: Number(leave.employeeId)
    };

    const request = editId === null
        ? axios.post(API, data)
        : axios.put(`${API}/${editId}`, data);

    request
        .then(() => {
            alert(editId === null
                ? "Leave Applied Successfully!"
                : "Leave Updated Successfully!");
            resetForm();
            loadLeaves();
        })
        .catch(error => console.error("Save Error:", error));
};

const handleEdit = (item) => {
    setLeave({
        employeeId: item.employeeId,
        fromDate: item.fromDate,
        toDate: item.toDate,
        reason: item.reason,
        status: item.status
    });
    setEditId(item.id);
};

const updateStatus = (item, status) => {
    const updatedLeave = {
        employeeId: Number(item.employeeId),
        fromDate: item.fromDate,
        toDate: item.toDate,
        reason: item.reason,
        status: status
    };

    axios.put(`${API}/${item.id}`, updatedLeave)
        .then(() => {
            alert("Leave " + status + " Successfully!");
            loadLeaves();
        })
        .catch(error => console.error("Status Error:", error));
};

const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this leave?")) {
        axios.delete(`${API}/${id}`)
            .then(() => {
                alert("Leave Deleted Successfully!");
                loadLeaves();
            })
            .catch(error => console.error("Delete Error:", error));
    }
};

return (
    <div className="leave-page">

        <h2>Leave Management</h2>
        <p>Apply and manage employee leave requests</p>

        <form className="employee-form" onSubmit={handleSubmit}>

            <input
                type="number"
                name="employeeId"
                placeholder="Employee ID"
                value={leave.employeeId}
                onChange={handleChange}
                required
            />

            <input
                type="date"
                name="fromDate"
                value={leave.fromDate}
                onChange={handleChange}
                required
            />

            <input
                type="date"
                name="toDate"
                value={leave.toDate}
                onChange={handleChange}
                required
            />

            <input
                name="reason"
                placeholder="Leave Reason"
                value={leave.reason}
                onChange={handleChange}
                required
            />

            <button type="submit">
                {editId === null ? "Apply Leave" : "Update Leave"}
            </button>

            {editId !== null && (
                <button type="button" onClick={resetForm}>
                    Cancel
                </button>
            )}

        </form>

        <h3>Leave Requests</h3>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Employee ID</th>
                    <th>From Date</th>
                    <th>To Date</th>
                    <th>Reason</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {leaves.map(item => (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.employeeId}</td>
                        <td>{item.fromDate}</td>
                        <td>{item.toDate}</td>
                        <td>{item.reason}</td>
                        <td>{item.status}</td>
                        <td>
                            <button onClick={() => handleEdit(item)}>
                                Edit
                            </button>

                            <button onClick={() => updateStatus(item, "Approved")}>
                                Approve
                            </button>

                            <button onClick={() => updateStatus(item, "Rejected")}>
                                Reject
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

export default Leave;