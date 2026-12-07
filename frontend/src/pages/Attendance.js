import React, { useEffect, useState } from "react";
import axios from "axios";

function Attendance() {
    const [attendance, setAttendance] = useState([]);

    const loadAttendance = () => {
        axios.get("http://localhost:8086/api/attendance")
            .then(response => setAttendance(response.data))
            .catch(error => console.error(error));
    };

    useEffect(() => {
        loadAttendance();
    }, []);

    return (
        <div>
            <h2>Attendance Management</h2>

            <h3>Attendance Records</h3>

            <table border="1" cellPadding="10">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Employee ID</th>
                        <th>Date</th>
                        <th>Check In</th>
                        <th>Check Out</th>
                        <th>Status</th>
                    </tr>
                </thead>

                <tbody>
                    {attendance.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>
                            <td>{item.employeeId}</td>
                            <td>{item.date}</td>
                            <td>{item.checkIn}</td>
                            <td>{item.checkOut}</td>
                            <td>{item.status}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Attendance;