
import React from "react";
import "./Settings.css";
import Sidebar from "../components/Sidebar";
import { FaBell } from "react-icons/fa";


function Settings() {
    return (
        <>
            <section className="settings">
                <div className="settingscontainer">
                    < Sidebar />
                    <div className="setting-page">

                        {/* <div className="content"> */}
                        <div className="setting-header">
                            <div className="setting-up">
                                <h1>Settings</h1>
                            </div>
                            <div className="top-section"> Z</div>
                        </div>
                        <div className="notification-row">
                            <p>Customize your experience</p>
                            <div className="notification-en">
                                <label>Enable Notifications</label>
                                <input type="checkbox" defaultChecked />
                            </div>
                        </div>
                        <div className="card notifications">
                            {/* <h2> <FaBell className="bell-icon" /> Notifications Settings</h2> */}


                        </div>

                        <div className="settings-container">
                            <div className="card account">
                                <h2>Account Settings</h2>

                                <div className="profile-setting">
                                    <div className="profile-circle">Z</div>
                                    <div>
                                        <h3>Zeel Gandhi</h3>
                                        <p>zeel@example.com</p>

                                        <button className="photo-btn">
                                            Change Photo
                                        </button>
                                    </div>
                                </div>
                                <label>Full Name</label>
                                <input type="text" placeholder="Please enter your name" />

                                <label>Email Address</label>
                                <input type="email" placeholder="Enter your email-id" />

                                <button className="update-btn">Update Profile</button>
                            </div>


                            <div className="right-section">
                                <div className="card-preferences">
                                    <h2>App Preferences</h2>

                                    <label>Theme</label>

                                    <div className="theme">
                                        <button className="light">☀ Light</button>
                                        <button className="dark">☾ Dark</button>
                                    </div>

                                    <div className="option">
                                        <label>Currency</label>
                                        <select>
                                            <option>INR (₹)</option>
                                            <option>USD ($)</option>
                                            <option>EUR (€)</option>
                                        </select>
                                    </div>

                                    <div className="option">
                                        <label>Language</label>
                                        <select>
                                            <option>English</option>
                                            <option>Hindi</option>
                                            <option>Gujarati</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* </div> */}
                    </div>
                </div>
            </section>
        </>
    );
}

export default Settings;
