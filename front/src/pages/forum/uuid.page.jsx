import BasicHeaderComponent from "../../components/headers/basicHeader.component";
import "./uuid.page.css";
import React from "react";
import ForumApi from "../../services/Forum.api";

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
      <div>
        <BasicHeaderComponent />
        <div>{this.forum.name}</div>
      </div>
    );
  }
}
