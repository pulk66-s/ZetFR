import React from "react";
import ChatApi from "../../services/Chat.api";
import "./basicChat.component.css";

export default class BasicChatComponent extends React.Component {
  constructor(props) {
    super(props);
    if (!this.props.uuid) {
      throw new Error("uuid is required");
    }
    ChatApi.getChatByUuid(this.props.uuid)
      .then((chat) => (this.chat = chat))
      .catch((error) => (this.chat = {}))
      .finally(() => this.forceUpdate());
  }

  render() {
    if (!this.chat) {
      return <div>Chat not found</div>;
    }
    return (
      <div className="chat_content_box">
        <div className="chat_content_top">
          <p>{this.chat.creator.name}:</p>
        </div>
        <div className="chat_content_bottom">
          <p dangerouslySetInnerHTML={{ __html: this.chat.content }}></p>
        </div>
      </div>
    );
  }
}
