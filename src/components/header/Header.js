import React, {useContext, useEffect, useRef, useState} from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  openSource,
  blogSection,
  talkSection,
  achievementSection,
  resumeSection,
  bigProjects,
  educationInfo
} from "../../portfolio";

function Header() {
  const {isDark} = useContext(StyleContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const viewExperience = workExperiences.display;
  const viewOpenSource = openSource.display;
  const viewSkills = skillsSection.display;
  const viewAchievement = achievementSection.display;
  const viewBlog = blogSection.display;
  const viewTalks = talkSection.display;
  const viewResume = resumeSection.display;
  const viewProjects = bigProjects.display;
  const viewEducation = educationInfo.display;

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && isMenuOpen) {
        setIsMenuOpen(false);
        if (menuButtonRef.current) {
          menuButtonRef.current.focus();
        }
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="/" className="logo">
          <span className="grey-color"> &lt;</span>
          <span className="logo-name">{greeting.username}</span>
          <span className="grey-color">/&gt;</span>
        </a>
        <div className="header-actions">
          <div className="header-theme-toggle">
            <ToggleSwitch />
          </div>
          <button
            ref={menuButtonRef}
            className="menu-btn"
            type="button"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="primary-menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className={isDark ? "navicon navicon-dark" : "navicon"} aria-hidden="true"></span>
          </button>
        </div>
        <nav aria-label="Primary navigation">
        <ul
          id="primary-menu"
          className={`${isDark ? "dark-menu menu" : "menu"}${
            isMenuOpen ? " menu-open" : ""
          }`}
        >
          {viewSkills && (
            <li>
              <a href="#skills" onClick={closeMenu}>Skills</a>
            </li>
          )}
          {viewEducation && (
            <li>
              <a href="#education" onClick={closeMenu}>Education</a>
            </li>
          )}
          {viewExperience && (
            <li>
              <a href="#experience" onClick={closeMenu}>Work Experiences</a>
            </li>
          )}
          {viewOpenSource && (
            <li>
              <a href="#opensource" onClick={closeMenu}>Open Source</a>
            </li>
          )}
          {viewProjects && (
            <li>
              <a href="#projects" onClick={closeMenu}>Projects</a>
            </li>
          )}
          {viewAchievement && (
            <li>
              <a href="#achievements" onClick={closeMenu}>Achievements</a>
            </li>
          )}
          {viewBlog && (
            <li>
              <a href="#blogs" onClick={closeMenu}>Blogs</a>
            </li>
          )}
          {viewTalks && (
            <li>
              <a href="#talks" onClick={closeMenu}>Talks</a>
            </li>
          )}
          {viewResume && (
            <li>
              <a
                href={greeting.resumeLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View resume (opens in new tab)"
                onClick={closeMenu}
              >
                Resume
              </a>
            </li>
          )}
          <li>
            <a href="#contact" onClick={closeMenu}>Contact Me</a>
          </li>
        </ul>
        </nav>
      </header>
    </Headroom>
  );
}
export default Header;
