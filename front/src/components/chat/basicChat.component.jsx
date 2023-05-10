import React from "react";
import ChatApi from "../../services/Chat.api";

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
      <div>
        <h1>Basic Chat</h1>
        <p>uuid: {this.chat.uuid}</p>
        <p>content: {this.chat.content}</p>
        <p>creator: {this.chat.creator.name}</p>
      </div>
    );
  }
}
