import React from "react";
import "./ExperienceCard.scss";

export default function ExperienceCard({cardInfo, isDark}) {
  const GetDescBullets = ({descBullets, isDark}) => {
    return descBullets
      ? descBullets.map((item, i) => (
          <li
            key={i}
            className={isDark ? "subTitle dark-mode-text" : "subTitle"}
          >
            {item}
          </li>
        ))
      : null;
  };

  return (
    <div className={isDark ? "experience-card-dark" : "experience-card"}>
      <div className="experience-banner">
        <div className="experience-div-company">
          <a
            href={cardInfo.companylink}
            target="_blank"
            rel="noopener noreferrer"
            className="experience-company-name-link"
          >
            <p className="experience-text-company">{cardInfo.company}</p>
          </a>
        </div>
        <a
          href={cardInfo.companylink}
          target="_blank"
          rel="noopener noreferrer"
          className="experience-company-link"
          aria-label={`${cardInfo.company} website`}
        >
          <img
            className="experience-roundedimg"
            src={cardInfo.companylogo}
            alt={cardInfo.company}
          />
        </a>
      </div>
      <div className="experience-text-details">
        <h3
          className={
            isDark
              ? "experience-text-role dark-mode-text"
              : "experience-text-role"
          }
        >
          {cardInfo.role}
        </h3>
        <p
          className={
            isDark
              ? "experience-text-date dark-mode-text"
              : "experience-text-date"
          }
        >
          {cardInfo.date}
        </p>
        {cardInfo.desc ? (
          <p
            className={
              isDark
                ? "subTitle experience-text-desc dark-mode-text"
                : "subTitle experience-text-desc"
            }
          >
            {cardInfo.desc}
          </p>
        ) : null}
        {cardInfo.descBullets && cardInfo.descBullets.length > 0 ? (
          <ul className="experience-bullets">
            <GetDescBullets descBullets={cardInfo.descBullets} isDark={isDark} />
          </ul>
        ) : null}
      </div>
    </div>
  );
}
