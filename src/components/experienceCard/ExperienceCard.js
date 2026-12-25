import React from "react";
import "./ExperienceCard.scss";

export default function ExperienceCard({cardInfo, isDark}) {
  return (
    <article className={isDark ? "experience-card-dark" : "experience-card"}>
      <div className="experience-header">
        <div className="experience-header-main">
          <a
            href={cardInfo.companylink}
            target="_blank"
            rel="noopener noreferrer"
            className="experience-company-name-link"
          >
            <h3 className="experience-text-company">{cardInfo.company}</h3>
          </a>
          <p className="experience-text-role">{cardInfo.role}</p>
          {cardInfo.desc ? (
            <p className="experience-note">{cardInfo.desc}</p>
          ) : null}
          <p className="experience-text-date">{cardInfo.date}</p>
        </div>
        <a
          href={cardInfo.companylink}
          target="_blank"
          rel="noopener noreferrer"
          className="experience-company-link"
          aria-label={`${cardInfo.company} website`}
        >
          <img className="experience-logo" src={cardInfo.companylogo} alt="" />
        </a>
      </div>
      <div className="experience-divider" aria-hidden="true" />
      {cardInfo.descBullets && cardInfo.descBullets.length > 0 ? (
        <ul className="experience-bullets">
          {cardInfo.descBullets.map((item, i) => (
            <li key={i} className="experience-bullet">
              {item}
            </li>
          ))}
        </ul>
      ) : null}
      {cardInfo.techTags && cardInfo.techTags.length > 0 ? (
        <div className="experience-tags" aria-label="Technologies">
          {cardInfo.techTags.map((tag, i) => (
            <span key={i} className="experience-tag">
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </article>
  );
}
