
import React from "react";
import "./Notification.css";
import Sidebar from "../components/Sidebar";
import { TiTick } from "react-icons/ti";
import { FaBell } from "react-icons/fa";
import { TbReport } from "react-icons/tb";
import { FaStar } from "react-icons/fa";

function Notifications() {

    return (
        <>
                    < Sidebar />
        <section className="notifications">
            <div className="notificationcontainer">
                <div className="notification-page">
                    <div className="notification-section">
                        <div className="top-heading">
                            <h2>Notifications</h2>
                            <button>Mark All as Read</button>
                        </div>
                        <p className="subtitle">
                            Stay updated with your latest activity
                        </p>

                        <div className="notification-list">

                            <div className="notification-card">
                                <div className="icon green"><TiTick  fill="green"/></div>
                                <div className="notification-text">
                                    <h3>Transaction Added</h3>
                                    <p>₹850 spent on Food</p>
                                </div>
                                <span>2h ago</span>
                            </div>

                            <div className="notification-card">
                                <div className="icon orange"><FaBell fill="yellow"/></div>
                                <div className="notification-text">
                                    <h3>Budget Alert</h3>
                                    <p>You have used 80% of your monthly budget.</p>
                                </div>
                                <span>4h ago</span>
                            </div>

                            <div className="notification-card">
                                <div className="icon purple"><TbReport /></div>
                                <div className="notification-text">
                                    <h3>Monthly Report Ready</h3>
                                    <p>Your January report is ready to view.</p>
                                </div>
                                <span>1d ago</span>
                            </div>

                            <div className="notification-card">
                                <div className="icon blue"><FaStar /></div>
                                <div className="notification-text">
                                    <h3>New Feature</h3>
                                    <p>Dark Mode is now available!</p>
                                </div>
                                <span>2d ago</span>
                            </div>

                            <div className="notification-card">
                                <div className="icon green"><TiTick  fill="green"/></div>
                                <div className="notification-text">
                                    <h3>Transaction Added</h3>
                                    <p>₹1,200 received from Salary</p>
                                </div>
                                <span>3d ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        </>
    );
}

export default Notifications;
