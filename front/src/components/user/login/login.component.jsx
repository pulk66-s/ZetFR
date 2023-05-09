import React from "react";
import SignupComponent from "../signup/signup.component";
import "./login.component.css";
import AuthApi from "../../../services/Auth.api";

export default class LoginComponent extends React.Component {
  constructor(props) {
    super(props);
    this.isLogin = true;
    this.state = {
      email: "",
      password: "",
    };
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

  handleFormChange = (event) => {
    event.preventDefault();

    const name = event.target.name;
    const value = event.target.value;

    this.setState({ [name]: value });
  };

  validForm = async (event) => {
    event.preventDefault();

    const response = await AuthApi.login(this.state.email, this.state.password);

    if (response) {
      console.log("response", response);
    }
  }

  isLoginComponent = () => {
    return (
      <div className="parent">
        <h2 className="login_text">LogIn</h2>
        <form onSubmit={this.validForm} className="form">
          <div className="input_div">
            <label htmlFor="email">email</label>
            <input type="email" name="email" onChange={this.handleFormChange} />
          </div>
          <div className="input_div">
            <label htmlFor="password">password</label>
            <input
              type="password"
              name="password"
              onChange={this.handleFormChange}
            />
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
