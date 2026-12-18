import "./T-history.css";
import Sidebar from "../components/Sidebar";
import { GiMagnifyingGlass } from "react-icons/gi";

function TransactionHistory() {
    return (
        <>
            <section className="transaction-history">
                <div className="historycontainer">
                    <Sidebar />
                    <div className="main">
                        <h1>Transaction History</h1>
                        <p>View and manage all your transactions</p>
                        <div className="search">
                            <input type="text" placeholder=" Search..." />
                            <GiMagnifyingGlass className="magnifier" />
                            <select>
                                <option>All</option>
                                <option>Income</option>
                                <option>Expense</option>
                            </select>
                        </div>
                        <div className="heading">
                            <span>Title</span>
                            <span>Category</span>
                            <span>Date</span>
                            <span>Amount</span>
                        </div>
                        <div className="details">
                            <span>Restaurant</span>
                            <span>Food</span>
                            <span>20 Nov 2026</span>
                            <span className="expense">- ₹850</span>
                        </div>

                        <div className="details">
                            <span>Shopping</span>
                            <span>Shopping</span>
                            <span>18 Nov 2026</span>
                            <span className="expense">- ₹2500</span>
                        </div>

                        <div className="details">
                            <span>Salary</span>
                            <span>Income</span>
                            <span>15 Nov 2026</span>
                            <span className="income">+ ₹25000</span>
                        </div>

                        <div className="details">
                            <span>Petrol</span>
                            <span>Transport</span>
                            <span>12 Nov 2026</span>
                            <span className="expense">- ₹1800</span>
                        </div>
                        <button>Previous</button>
                        <button>1</button>
                        <button>Next</button>

                    </div>



                </div>
            </div>
        </section >
        </>
    )
}