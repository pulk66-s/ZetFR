import React, { useState } from "react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import "./richChatEditor.component.css";

function RichChatEditor(props) {
  let [value, setValue] = useState("");
  let onSubmitFct = () => {
    if (props.onSubmit) {
      props.onSubmit(value);
    }
  };

  return (
    <div className="editor_container">
      <ReactQuill
        className="editor"
        theme="snow"
        value={value}
        onChange={setValue}
      />
      <button onClick={onSubmitFct} className="btn btn-primary">
        Publier
      </button>
    </div>
  );
}

export default RichChatEditor;
