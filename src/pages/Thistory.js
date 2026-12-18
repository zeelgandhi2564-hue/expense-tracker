import "./Thistory.css";
import Sidebar from "../components/Sidebar";
import { GiMagnifyingGlass } from "react-icons/gi";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";

function Thistory() {
    return (
        <>
            <section className="transaction-history">
                <div className="historycontainer">
                    <div className="history-page">
                        <Sidebar />
                        <div className="main">
                            <div className="heaad">
                                <div className="smaller">
                                    <h1>Transaction History</h1>
                                    <p>View and manage all your transactions</p>
                                </div>
                                <div className="search">
                                    <div className="header-opt">
                                        <GiMagnifyingGlass className="magnifier" />
                                        <input type="text" className="srch" placeholder=" Search..." />
                                    </div>
                                    <select>
                                        <option>All</option>
                                        <option>Income</option>
                                        <option>Expense</option>
                                    </select>
                                </div>
                            </div>
                            <table className="table">
                                <tr>
                                    
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Amount</th>
                                    <th>Action</th>

                                </tr>
                                <tr>
                                    <td>Restaurant</td>
                                    <td>Food</td>
                                    <td>20 Nov 2026</td>
                                    <td className="expense">- ₹850</td>
                                    <td><MdEdit /> <MdDelete fill="red" /></td>

                                </tr>
                                <tr>
                                    <td>Online Shopping</td>
                                    <td>Shopping</td>
                                    <td>18 Nov 2026</td>
                                    <td className="expense">- ₹2500</td>
                                      <td><MdEdit /> <MdDelete fill="red"/></td>
                                </tr>
                                <tr>
                                    <td>Salary</td>
                                    <td>Salary</td>
                                    <td>15 Nov 2026</td>
                                    <td className="income">+ ₹25000</td>
                                      <td><MdEdit /> <MdDelete fill="red" /></td>
                                </tr>
                                <tr>
                                    <td>Petrol</td>
                                    <td>Transport</td>
                                    <td>12 Nov 2026</td>
                                    <td className="expense">- ₹1800</td>
                                      <td><MdEdit /> <MdDelete fill="red" /></td>
                                </tr>
                                <tr>
                                    <td>Electricity Bill</td>
                                    <td>Bills</td>
                                    <td>10 Nov 2026</td>
                                    <td className="expense">- ₹1200</td>
                                      <td><MdEdit /> <MdDelete fill="red" /></td>
                                </tr>
                                <button>Previous</button>
                                <button>1</button>
                                <button>Next</button>

                            </table>
                        </div>
                    </div>

                </div>
            </section >
        </>
    )
}
export default Thistory;