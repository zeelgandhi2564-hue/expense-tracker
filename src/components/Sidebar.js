import { IoIosWallet } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    return (
        <>
                    <div className="sidebar">
                        <IoIosWallet className="wallet-ic" />
                        <h2>Expense Tracker</h2>
                        <ul>
                            <li className="menu"> {<NavLink to="/dashboard" className="dash">Dashboard</NavLink>}</li>
                            <li className="menu"> {<NavLink to="/add-transaction" className="add-transaction">Add Transaction</NavLink>}</li>
                            <li className="menu"> {<NavLink to="/transactionhistory" className="t_history">Transaction History</NavLink>}</li>
                            <li className="menu"> {<NavLink to="/analytics" className="analytic">Expense Analytics</NavLink>}</li>
                            <li className="menu"> {<NavLink to="/notification" className="notification">Notification</NavLink>}</li>
                            <li className="menu"> {<NavLink to="/savings" className="saving">Budget & Savings</NavLink>}</li>
                            <li className="menu"> {<NavLink to="/settings" className="settings">Settings</NavLink>}</li>
                        </ul>
                        <button className="logout" onClick={()=>{navigate('/login')}}>Logout</button>
                    </div>
        
        </>
    )
}
export default Sidebar;

