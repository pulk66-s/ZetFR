import BasicHeaderComponent from "../../components/headers/basicHeader.component";
import "./uuid.page.css";
import React from "react";
import ForumApi from "../../services/Forum.api";
import BasicChatComponent from "../../components/chat/basicChat.component";
import RichChatEditor from "../../components/chat/richChatEditor.component";
import ChatApi from "../../services/Chat.api";
import Storage from "../../services/Storage";
import AuthApi from "../../services/Auth.api";
import UserApi from "../../services/User.api";

export default class ForumByUuidPage extends React.Component {
  constructor(props) {
    super(props);

    this.forum = {};
    const url = window.location.href;
    const uuid = url.split("/").pop();
    const token = Storage.getLoginToken();

    AuthApi.validUserToken(token)
      .then((res) => {
        this.isLogged = res;
        const user = Storage.getUserInfo();

        UserApi.getByEmail(user.email, token)
          .then((user) => (this.loggedUser = user[0]))
          .catch(() => (this.loggedUser = {}))
          .finally(() => this.forceUpdate());
      })
      .catch(() => (this.isLogged = false))
      .finally(() => this.forceUpdate());

    ForumApi.getByUuid(uuid)
      .then((forum) => (this.forum = forum))
      .catch((err) => (this.forum = {}))
      .finally(() => this.forceUpdate());
  }

  submitChat = async (value) => {
    console.log(value);
    console.log("submit", value, this.forum, this.loggedUser)
    const res = await ChatApi.createChat(
      value,
      this.forum.uuid,
      this.loggedUser.uuid
    );

    console.log(res);
  };

  render() {
    console.log(this.forum);
    if (!this.forum) {
      return <div className="full_size contouring_blue">Loading...</div>;
    }
    return (
      <div className="full_size contouring_blue parent_div">
        <BasicHeaderComponent />
        <div className="forum_box contouring_red">
          <div className="forum_header contouring_blue">
            <div className="forum_title">{this.forum.name}</div>
            <div className="forum_description">{this.forum.description}</div>
            <div className="forum_creator">
              Creator: {this.forum.creator?.name ?? "Unknown"}
            </div>
          </div>
          <div className="chat_box contouring_blue">
            {this.forum.chats?.map((chat) => (
              <BasicChatComponent uuid={chat.uuid} />
            ))}
            <RichChatEditor
              onSubmit={this.submitChat}
              className="contouring_yellow"
            />
          </div>
        </div>
      </div>
    );
  }
}
