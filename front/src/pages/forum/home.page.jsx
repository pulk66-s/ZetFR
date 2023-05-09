import "./home.page.css";
import React from "react";
import Storage from "../../services/Storage";
import AuthApi from "../../services/Auth.api";
import ForumApi from "../../services/Forum.api";

export default class HomeForumComponent extends React.Component {
  constructor(props) {
    super(props);

    this.forums = [];
    let token = Storage.getLoginToken();

    if (!token) {
      this.isLogged = false;
    }
    AuthApi.validUserToken(token)
      .then((res) => (this.isLogged = res))
      .catch((err) => (this.isLogged = false))
      .finally(() => this.forceUpdate());

    ForumApi.getForum(1, 5)
      .then((res) => (this.forums = res))
      .catch((err) => (this.forums = []))
      .finally(() => this.forceUpdate());
  }

  header = () => {
    return (
      <div className="header_div">
        <header>
          <div>
            <a href="/zet/rules">
              <p>Rules</p>
            </a>
          </div>
        </header>
      </div>
    );
  };

  createForum = (forum) => {
    console.log(forum);
    return (
      <div className="box_forum">
        <div className="forum_left">
          <div>Creator: {forum.creator ?? "Unknown"}</div>
        </div>
        <div className="forum_right">
          <div className="forum_name">{forum.name}</div>
          <div className="forum_description">{forum.description}</div>
        </div>
      </div>
    );
  };

  render = () => {
    if (this.isLogged === false) {
      window.location.href = "/user/disconnected";
      return <div></div>;
    }
    return (
      <div className="parent_div">
        {this.header()}
        <div className="forum_body">
          <h1>Latest Forums</h1>
          <div className="forum_list">
            {this.forums.map((forum) => this.createForum(forum))}
          </div>
        </div>
      </div>
    );
  };
}
