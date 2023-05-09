import React from "react";
import SignupComponent from "../signup/signup.component";
import "./login.component.css";

export default class LoginComponent extends React.Component {
  constructor(props) {
    super(props);
    this.isLogin = true;
  }

  changeSignup = () => {
    console.log("changeSignup");
    this.isLogin = false;
    // window.location.reload(false);
    this.forceUpdate();
  };

  isSignupComponent = () => {
    return <SignupComponent />;
  };

  isLoginComponent = () => {
    return (
      <div className="parent">
        <h2 className="login_text">LogIn</h2>
        <form className="form">
          <div className="input_div">
            <label htmlFor="email">email</label>
            <input type="email" />
          </div>
          <div className="input_div">
            <label htmlFor="password">password</label>
            <input type="password" />
          </div>
          <div className="submit_btn">
            <button className="btn btn-primary">LogIn</button>
          </div>
        </form>
        <div className="signup_div">
          <a onClick={this.changeSignup}>Sign Up</a>
        </div>
      </div>
    );
  };

  render = () => {
    if (this.isLogin === true) {
      return this.isLoginComponent();
    }
    return this.isSignupComponent();
  };
}
