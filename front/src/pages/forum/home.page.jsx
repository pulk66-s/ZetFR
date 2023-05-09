import "./home.page.css";
import React from "react";
import Storage from "../../services/Storage";
import AuthApi from "../../services/Auth.api";

export default class HomeForumComponent extends React.Component {
  constructor(props) {
    super(props);

    let token = Storage.getLoginToken();

    if (!token) {
      this.isLogged = false;
    }
    AuthApi.validUserToken(token)
      .then((res) => {
        this.isLogged = res;
      })
      .catch((err) => {
        this.isLogged = false;
      })
      .finally(() => {
        this.forceUpdate();
      });
  }

  header = () => {
    return <header>
      
    </header>
  }

  render = () => {
    if (this.isLogged === false) {
      window.location.href = "/user/disconnected";
      return <div></div>;
    }
    return <div className="parent_div">
      {this.header()}
      <h1>Forum</h1>
    </div>;
  };
}
