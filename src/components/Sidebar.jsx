function Sidebar({
    setActivePage, activePage })
    {
        const menuItems = [
            "Employees",
            "Attendance",
            "Departments",
            "Leaves"
        ];

        return (
            <div className="sidebar">
               <div className="logo">
                <h2> SmartHR</h2>
                <p>HR & Employee Management</p>
            </div>
            <div className="menu">
                {
                    menuItems.map((item) => (
                         <div
                         key={item} 
                          className={`menu-item $ {activePage === item ? "active" : ""}`}
                          onClick={() => setActivePage(item)}
                          >
                            {item}
                        </div>
                    )   )
}
            </div>
            </div>
        );
    }

    export default Sidebar;