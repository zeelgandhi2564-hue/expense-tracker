import { Link } from "react-router-dom";
import "./Register.css";
import { IoIosWallet } from "react-icons/io";

function Register() {
    return (
        <>
            <section className="register">
                <div className="register-container">
                    <div className="register-page">
                        <div className="left-register">
                            <div className="left-register-absolute"></div>
                            <div className="heading">
                                <div className="heading-ico">
                                    <IoIosWallet className="wallet-ico" />
                                    <h1 className="Logoo">Expense Tracker</h1>
                                </div>
                                <h2 className="smal-head">Manage your money smarter, Live better.</h2>

                                {<div className="image">
                                    <img src={require("../assets/login.img.png")} alt="wallet wallet" />
                                </div>}
                            </div>
                        </div>
                        <div className="register-r">
                            <h3>Create Account</h3>
                            <p>Register to manage your money</p>
                            <form>
                                <input type="text" className="text" placeholder="Full Name" />
                                <input type="email" className="text" placeholder="Email Address" />
                                <input type="password" className="text" placeholder="Password" />
                                <input type="password" className="text" placeholder="Confirm Password" />
                                <button type="submit" className="submit"> Register</button>
                            </form>
                            <div className="small-text">
                            <p> Already have an account?
                                {<Link to="/login" className="loginn"> login</Link>}
                            </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Register;
