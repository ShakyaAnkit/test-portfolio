import React, {useContext} from "react";
import emoji from "react-easy-emoji";
import StyleContext from "../../contexts/StyleContext";
import "./ToggleSwitch.scss";

const ToggleSwitch = () => {
  const {isDark} = useContext(StyleContext);
  const styleContext = useContext(StyleContext);

  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => {
        styleContext.changeTheme();
      }}
    >
      <span className={isDark ? "slider round checked" : "slider round"}>
        <span className="emoji" aria-hidden="true">
          {isDark ? emoji("🌜") : emoji("☀️")}
        </span>
      </span>
    </button>
  );
};
export default ToggleSwitch;
