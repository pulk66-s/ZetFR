import "./login.component.css";

function LoginComponent() {
  return (
    <div className="parent">
      <h2 className="login_text">LogIn</h2>
      <form className="form">
        <div className="input_div">
          <label for="email">email</label>
          <input type="email" />
        </div>
        <div className="input_div">
          <label for="password">password</label>
          <input type="password" />
        </div>
        <div className="submit_btn">
          <button className="btn btn-primary">LogIn</button>
        </div>
      </form>
    </div>
  );
}

export default LoginComponent;
