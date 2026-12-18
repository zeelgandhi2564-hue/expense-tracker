import "./Lg.css";
import { Link, useNavigate } from "react-router-dom";
import { IoIosWallet } from "react-icons/io";

function Lg() {
  return (
    <>
      <section className="login-sec">
        <div className="login-container">
          <div className="login-page">
            <div className="left-login">
              <div className="left-login-absolute"></div>
              <div className="heading">
                <div className="heading-icon">
                  <IoIosWallet className="wallet-icon" />
                  <h1 className="Logo">Expense Tracker</h1>
                </div>
                <h2 className="small-head">Manage your money smarter, Live better.</h2>

                {<div className="image">
                  <img src={require("../assets/login.img.png")} alt="wallet wallet" />
                </div>}
              </div>
            </div>
            <div className="right-login">
              <div className="title">
                <button className="login-title">Login</button>
                  {<Link to="/register" className="registerr ">Register</Link>}
              </div>
              <form className="login-form">
                <input type="email" className="text" placeholder="Email Address" />
                <input type="password" className="text" placeholder="Password" />
                <button className="login-tab">Login</button>
                {<Link to="/dashboard" className="dash">Dashboard</Link>}
                <p className="ques">Don't have an account?  {<Link to="/register" className="register ">Register</Link>}</p>
                <div className="titles">
                  <h3>Track . Save . Grow❤️</h3>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section >
    </>

  )
}
export default Lg;