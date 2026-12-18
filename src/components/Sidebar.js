import { IoIosWallet } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

    const navigate = useNavigate();

    return (
        <>
                    <div className="sidebar">
                        <IoIosWallet className="wallet-ic" />
                        <h2>Expense Tracker</h2>
                        <ul>
                            <li className="active-menu"> {<Link to="/dashboard" className="dash">Dashboard</Link>}</li>
                            <li className="menu"> {<Link to="/add-transaction" className="add-transaction">Add Transaction</Link>}</li>
                            <li className="menu"> {<Link to="/transactionhistory" className="t_history">Transaction History</Link>}</li>
                            <li className="menu"> {<Link to="/analytics" className="analytics">Expense Analytics</Link>}</li>
                            <li className="menu">Budget & Savings</li>
                            <li className="menu">Profile & Settings</li>
                        </ul>
                        <button className="logout" onClick={()=>{navigate('/login')}}>Logout</button>
                    </div>
           
        </>
    )
}
export default Sidebar;

