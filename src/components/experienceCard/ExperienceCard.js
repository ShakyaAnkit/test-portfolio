import React from "react";
import "./ExperienceCard.scss";

export default function ExperienceCard({cardInfo, isDark}) {
  return (
    <article className={isDark ? "experience-entry-dark" : "experience-entry"}>
      <div className="experience-entry-header">
        <div className="experience-entry-heading">
          <p className="experience-role">{cardInfo.role}</p>
          <a
            href={cardInfo.companylink}
            target="_blank"
            rel="noopener noreferrer"
            className="experience-company-name-link"
          >
            <span className="experience-company">{cardInfo.company}</span>
          </a>
          <p className="experience-dates">
            {cardInfo.date}
            {cardInfo.location ? ` · ${cardInfo.location}` : ""}
          </p>
          {cardInfo.desc ? (
            <p className="experience-note">{cardInfo.desc}</p>
          ) : null}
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
