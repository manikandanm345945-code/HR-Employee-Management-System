import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Employee from "./pages/Employee";
import Attendance from "./pages/Attendance";
import Department from "./pages/Department";
import Leave from "./pages/Leave";
import "./App.css";

function App() {
    const [activePage, setActivePage] = useState("Employees");

    return (
        <div className="app">

            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <div className="main-content">

                <header className="top-header">
                    <h2>SmartHR Management System</h2>
                    <h3>Welcome, Manikandan!</h3>
                </header>

                <div className="content-box">

                    {activePage === "Employees" && <Employee />}

                    {activePage === "Attendance" && <Attendance />}

                    {activePage === "Departments" && <Department />}
                    
                    {activePage === "Leaves" && <Leave />}

                </div>
            </div>
        </div>
    );
}

export default App;