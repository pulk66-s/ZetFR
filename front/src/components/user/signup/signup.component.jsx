import React from "react";
import "./signup.component.css";
import LoginComponent from "../login/login.component";

export default class SignupComponent extends React.Component {
  constructor(props) {
    super(props);
    this.isSignup = true;
    this.state = {
      username: "",
      email: "",
      password: "",
    };
  }

  isLoginComponent = () => {
    return <LoginComponent />;
  };

  changeLogin = () => {
    this.isSignup = false;
    this.forceUpdate();
  };

  isSignupComponent = () => {
    return (
      <div className="parent">
        <h2 className="login_text">SignUp</h2>
        <form className="form">
          <div className="input_div">
            <label htmlFor="username">username</label>
            <input type="text" />
          </div>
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
          <a onClick={this.changeLogin}>Log in</a>
        </div>
      </div>
    );
  };

  render = () => {
    if (this.isSignup) {
      return this.isSignupComponent();
    }
    return this.isLoginComponent();
  };
}
