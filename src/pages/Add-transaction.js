import "./Add-transaction.css";
import Sidebar from "../components/Sidebar";

function Addtransaction() {
    return (
        <>
            <section className="addtransaction">
                <div className="transactioncontainer">
                    <div className="transaction-page">
                        <Sidebar />
                        <div className="main-content">
                            <h1>Add New Transaction</h1>
                            <p>Enter the details of your new transaction below.</p>
                            <form>
                                <label>Transaction Title</label>
                                <input type="text" className="input" placeholder="e.g. Electricity Bill" />
                                <div className="flex-row">
                                    <div>
                                        <label>Amount </label>
                                        <input type="number" className="input" placeholder="Enter amount" />
                                    </div>
                                    <div className="selectt">
                                        <label>Type</label>
                                        <select className="select">
                                            <option>Expense</option>
                                            <option>Income</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="flex-row">
                                    <div>
                                        <label>Category</label>
                                        <select className="input">
                                            <option>Food</option>
                                            <option>Shopping</option>
                                            <option>Travel</option>
                                            <option>Education</option>
                                            <option>Other</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label>Date</label>
                                        <input type="date" className="input" />
                                    </div>
                                </div>
                                <label>Note Optional</label>
                                <textarea placeholder="Add a note..." className="input"></textarea>
                                <button type="button" className="save-btn" onClick={() => alert("Transaction Saved!")}> Save Transaction</button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Addtransaction;