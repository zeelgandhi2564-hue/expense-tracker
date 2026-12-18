import "./Dashboard.css";
import { IoIosWallet } from "react-icons/io";
import { FaArrowAltCircleUp } from "react-icons/fa";
import { FaArrowAltCircleDown } from "react-icons/fa";
import { HiArrowSmallRight } from "react-icons/hi2";
import { TbToolsKitchen2 } from "react-icons/tb";
import { GiShoppingBag } from "react-icons/gi";
import { BiSolidShoppingBags } from "react-icons/bi";
import { FaCar } from "react-icons/fa6";
import Sidebar from "../components/Sidebar";


function Dashboard() {
    const transactions = [
        {
            title: "Dinner at Restaurant",
            date: "Nov 20, 2026",
            amount: "- ₹850",
            type: "expense"
        },
        {
            title: "Online Shopping",
            date: "Nov 18, 2026",
            amount: "- ₹2,500",
            type: "expense"
        },
        {
            title: "Salary",
            date: "Nov 15, 2026",
            amount: "+ ₹25,000",
            type: "income"
        },
        {
            title: "Petrol",
            date: "Nov 12, 2026",
            amount: "- ₹1,800",
            type: "expense"
        }
    ];

    return (
        <>
        <Sidebar/>
            <section className="Dashboard">
                <div className="dashboard">
                    <main className="dashboard-content">
                        <div className="header">
                            <div>
                                <h1>Dashboard</h1>
                                <p>Welcome back!</p>
                            </div>

                            <div className="profile">Z</div>
                        </div>


                        <div className="list">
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


                        <div className="box">
                            <div className="bottom-section">
                                <div className="boxx">
                                    <h3>Spending Overview</h3>
                                    <div className="chart-section">
                                        <img src={require("../assets/piechart.png")} alt="chart" className="chart-img" />
                                        <div className="categories">
                                            <p>🟣 Food <b>35%</b></p>
                                            <p>🌸 Shopping <b>25%</b></p>
                                            <p>🟠 Travel <b>15%</b></p>
                                            <p>🟢 Bills <b>15%</b></p>
                                            <p>🔵 Others <b>10%</b></p>
                                        </div>
                                    </div>
                                </div>

                                <div className="expense-chart">
                                    <div className="box-header">
                                        <h3>Recent Transactions</h3>
                                        <a href="#">View All
                                            <HiArrowSmallRight className="arrow-d" /> </a>
                                    </div>
                                    <div className="transaction">
                                        <TbToolsKitchen2 className="icon" />
                                        <div className="details">
                                            <h4>Dinner at Restaurant</h4>
                                            <p>Nov 20, 2026</p>
                                        </div>
                                        <span className="expense">- ₹850</span>
                                    </div>

                                    <div className="transaction">
                                        <GiShoppingBag className="iconbagl" />
                                        <div className="details">
                                            <h4>Online Shopping</h4>
                                            <p>Nov 18, 2026</p>
                                        </div>
                                        <span className="expense">- ₹2,500</span>
                                    </div>

                                    <div className="transaction">
                                        <BiSolidShoppingBags className="iconsal" />
                                        <div className="details">
                                            <h4>Salary</h4>
                                            <p>Nov 15, 2026</p>
                                        </div>
                                        <span className="income">+ ₹25,000</span>
                                    </div>

                                    <div className="transaction">
                                        <FaCar className="iconcar" />
                                        <div className="details">
                                            <h4>Petrol</h4>
                                            <p>Nov 12, 2026</p>
                                        </div>
                                        <span className="expense">- ₹1,800</span>
                                    </div>
                                 </div>
                            </div>
                        </div>
                    </main>
                </div>
            </section>
            {/* { <Link to="login">Login</Link> } */}

        </>


    );
}

export default Dashboard;