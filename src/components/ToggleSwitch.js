// ToggleSwitch.js
import React from "react";
import { useToggle } from "./hooks/useToggle";

const ToggleSwitch = ({ label }) => {
  const [isOn, toggle] = useToggle(false);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
      <span style={{ fontSize: "16px", fontWeight: "500" }}>{label}</span>

      <div
        onClick={toggle}
        style={{
          width: "50px",
          height: "28px",
          borderRadius: "50px",
          background: isOn ? "#4cd964" : "#ccc",
          position: "relative",
          cursor: "pointer",
          transition: "background 0.3s ease",
        }}
      >
        <div
          style={{
            width: "22px",
            height: "22px",
            borderRadius: "50%",
            background: "white",
            position: "absolute",
            top: "3px",
            left: isOn ? "25px" : "3px",
            transition: "left 0.3s ease",
            boxShadow: "0 2px 5px rgba(0,0,0,0.3)",
          }}
        ></div>
      </div>
    </div>
  );
};

export default ToggleSwitch;
