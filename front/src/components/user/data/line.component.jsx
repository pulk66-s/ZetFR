import { useState } from "react";
import "./line.component.css";

export default function UserDataLine(props) {
  const [user, userSet] = useState(props.user ?? {});

  return (
    <div className="user_data_line">
      <ul className="line">
        <li>{user.uuid}</li>
        <li>{user.name}</li>
        <li>{user.email}</li>
        <li>{user.password}</li>
      </ul>
    </div>
  );
}
