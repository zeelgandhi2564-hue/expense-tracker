import React from "react";
import "./Savings.css";
import Sidebar from "../components/Sidebar";

function Savings() {
    return (
        <>
            <section className="savings">
                <div className="savingscontainer">
                    <div className="s-page">

                        < Sidebar />
                        <div className="savings-section">
                            <div className="savings-up">
                                <h1>Budget & Savings</h1>
                                <p>Plan better. Save more.</p>
                            </div>
                            <div className="budget-box">
                                <div className="budget-form">                   
                                <h2>Set Monthly Budget</h2>
                                <input type="number" placeholder="Enter amount (₹)" />
                                <button>Save Budget</button>
                                <h2>Budget Progress</h2>
                                <div className="progress">
                                    <div className="progress-fill"></div>
                                </div>
                                <h3>75%</h3>
                                <h3>₹15,000 spent of ₹20,000</h3>
                                </div>
                                <div className="right-sec">
                                    <img src={require("../assets/savings.png")} alt="save" className="coin" />
                                </div>
                            </div>




                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Savings;
