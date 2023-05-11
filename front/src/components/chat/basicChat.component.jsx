import React, { useEffect, useState } from "react";
import ChatApi from "../../services/Chat.api";
import "./basicChat.component.css";
import Swal from "sweetalert2";
import reportChatApi from "../../services/ReportChat.api";
import Storage from "../../services/Storage";

export default function BasicChatComponent(props) {
  let [chat, setChat] = useState({});
  let [isClicked, setIsClicked] = useState(false);
  let token = Storage.getLoginToken();
  let user = Storage.getUserInfo();

  if (!props.uuid) {
    throw new Error("uuid is required");
  }

  useEffect(() => {
    const fetchData = async (uuid) => {
      setChat(await ChatApi.getChatByUuid(uuid));
    };

    fetchData(props.uuid);
  }, [props.uuid]);

  const onClickReport = async () => {
    Swal.fire({
      title: "Report this chat",
      input: "text",
      inputLabel: "Reason",
      inputAttributes: {
        autocapitalize: "off",
      },
      showCancelButton: true,
      confirmButtonText: "Send",
      showLoaderOnConfirm: true,
      preConfirm: async (reason) => {
        const res = await reportChatApi.create(
          user.uuid,
          props.uuid,
          reason
        );

        if (!res) {
          Swal.showValidationMessage(
            "Something went wrong, please try again later."
          );
          return;
        }
        Swal.showValidationMessage(`Chat reported: for reason: ${reason}`);
      },
    });
  };

  if (!chat) {
    return <div>Chat not found</div>;
  }
  return (
    <div className="chat_content_parent">
      <div className="chat_content_box">
        <div className="chat_content_top">
          <p>{chat.creator?.name}:</p>
          <i
            onClick={() => setIsClicked(!isClicked)}
            class="fa-solid fa-bars"
          ></i>
        </div>
        <div className="chat_content_bottom">
          <p dangerouslySetInnerHTML={{ __html: chat.content }}></p>
        </div>
      </div>
      {isClicked ? (
        <div className="options">
          <i onClick={onClickReport} class="fa-solid fa-flag"></i>
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
}
