
import React from "react";
import "./Analytics.css";
import { IoIosWallet } from "react-icons/io";
import { FaArrowAltCircleUp } from "react-icons/fa";
import { FaArrowAltCircleDown } from "react-icons/fa";
import { GiHamburger } from "react-icons/gi";
import Sidebar from "../components/Sidebar";
import { FaCarSide } from "react-icons/fa";
import { FaRegLightbulb } from "react-icons/fa6";
import { GiCardboardBoxClosed } from "react-icons/gi";

import { RiShoppingBag2Fill } from "react-icons/ri";

function Analytics() {
    return (
        <>
            <section className="analytics">
                <div className="analyticscontainer">
                    <div className="analytics-page">
                        <Sidebar />
                        <div className="content">
                            <input type="text" className="engine" placeholder="Search anything.." />
                            <h3 className="topic">Expense Analytics</h3>
                            <p className="small-topic"> Know where your money goes!</p>

                            <div className="lists">
                                <div className="purple">
                                    <IoIosWallet className="list-ic" />
                                    <div className="list-text">
                                        <p>Total Balance</p>
                                        <h2>₹17,500</h2>
                                        <span>↑ 12%</span>
                                    </div>
                                </div>

                                <div className="green">
                                    <FaArrowAltCircleUp className="arrow-ic" />
                                    <div className="list-text">
                                        <p>Total Income</p>
                                        <h2>₹25,000</h2>
                                        <span>↑ 8%</span>
                                    </div>
                                </div>

                                <div className="pink">
                                    <FaArrowAltCircleDown className="red-arrow-ic" />
                                    <div className="list-text">
                                        <p>Total Expenses</p>
                                        <h2>₹7,500</h2>
                                        <span>↑ 5%</span>
                                    </div>
                                </div>

                                <div className="purple">
                                    <IoIosWallet className="list-ic" />
                                    <div className="list-text">
                                        <p>Monthly Budget</p>
                                        <h2>₹20,000</h2>
                                    </div>
                                </div>
                            </div>
                            <div className="section">
                                <div className="bargraph">
                                    <h2>Spending Trend</h2>
                                    <div className="months">
                                        <div><div className="bar b1"></div>Jul</div>
                                        <div><div className="bar b2"></div>Aug</div>
                                        <div><div className="bar b3"></div>Sep</div>
                                        <div><div className="bar b4"></div>Oct</div>
                                        <div><div className="bar b5"></div>Nov</div>
                                        <div><div className="bar b6"></div>Dec</div>
                                    </div>
                                </div>

                                <div className="pie">
                                    <h2>Expense by Category</h2>
                                    <div className="chart-wrap">
                                        <div className="chart-box">
                                            <div className="pie-chart">
                                                <div className="chart-text">
                                                    <h2>₹7,500</h2>
                                                    <p>Total Spent</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="chart-content">
                                            <p><GiHamburger fill="brown" />  Food - 35%</p>
                                            <p> <RiShoppingBag2Fill fill="blue" /> Shopping - 25%</p>
                                            <p><FaCarSide fill="red" /> Travel - 15%</p>
                                            <p> <FaRegLightbulb fill="yellow" /> Bills - 15%</p>
                                            <p><GiCardboardBoxClosed fill="Burlywood" />Others - 10%</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="sections">
                                <div className="list-cards">
                                    <h2>Key Insights</h2>
                                    <div className="carrds">
                                        <div className="card">
                                            <h3>🛒 Food Expenses</h3>
                                            <p>You spent 35% more on Food this month.</p>
                                        </div>

                                        <div className="card-g">
                                            <h3>📈 Spending</h3>
                                            <p>Your expenses are 5% higher than last month.</p>
                                        </div>

                                        <div className="card-r">
                                            <h3>⭐ Savings</h3>
                                            <span>You saved ₹17,500 this month.</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="month-view">
                                    <h2>Monthly Summary</h2>

                                    <p>July - ₹5,000</p>
                                    <p>August - ₹7,000</p>
                                    <p>September - ₹6,000</p>
                                    <p>October - ₹8,000</p>
                                    <p>November - ₹7,500</p>
                                    <p>December - ₹7,500</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Analytics;
