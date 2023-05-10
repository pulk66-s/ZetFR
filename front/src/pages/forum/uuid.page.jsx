import BasicHeaderComponent from "../../components/headers/basicHeader.component";
import "./uuid.page.css";
import React from "react";
import ForumApi from "../../services/Forum.api";
import BasicChatComponent from "../../components/chat/basicChat.component";

export default class ForumByUuidPage extends React.Component {
  constructor(props) {
    super(props);
    let url = window.location.href;
    let uuid = url.split("/").pop();
    this.forum = {};

    ForumApi.getByUuid(uuid)
      .then((forum) => (this.forum = forum))
      .catch((err) => (this.forum = {}))
      .finally(() => this.forceUpdate());
  }

  render() {
    return (
      <div className="full_size contouring_blue parent_div">
        <BasicHeaderComponent />
        <div className="forum_box contouring_red">
          <div className="forum_header contouring_blue">
            <div className="forum_title">{this.forum.name}</div>
            <div className="forum_description">{this.forum.description}</div>
            <div className="forum_creator">
              Creator: {this.forum.creator ?? "Unknown"}
            </div>
          </div>
          <div className="chat_box contouring_blue">
            {this.forum.chats?.map((chat) => (
              <BasicChatComponent uuid={chat.uuid} />
            ))}
          </div>
        </div>
      </div>
    );
  }
}
