import React, { useState } from "react";
import "./create.page.css";
import ForumApi from "../../services/Forum.api";
import Storage from "../../services/Storage";

function CreateForumPage() {
  let [name, setName] = useState("");
  let [description, setDescription] = useState("");

  const submitForm = async (e) => {
    e.preventDefault();
    const user = Storage.getUserInfo();

    const res = await ForumApi.createForum(name, description, user.uuid );
    console.log("forum", name, description, user.uuid, res);
  };

  return (
    <div className="create_forum_parent">
      <div className="create_forum_main">
        <h1>Create your forum</h1>
        <form onSubmit={submitForm}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              type="text"
              value={name}
              className="form-control"
              onChange={(e) => {
                e.preventDefault();
                setName(e.target.value);
              }}
            />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              className="form-control"
              rows="3"
              value={description}
              onChange={(e) => {
                e.preventDefault();
                setDescription(e.target.value);
              }}
            ></textarea>
          </div>
          <button type="submit" className="btn btn-primary">
            Create
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateForumPage;
