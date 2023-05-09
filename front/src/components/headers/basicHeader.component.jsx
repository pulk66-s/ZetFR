import "./basicHeader.component.css";
import React from "react";

export default class BasicHeaderComponent extends React.Component {
  render = () => {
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
}
