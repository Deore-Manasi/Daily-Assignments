import React from "react";
import "./PatientCard.css";

function PatientCard({
  id,
  name = "Hll",
  age = 20,
  gender = "Male",
  condition = "Jinda hai",
  doctor = "Koi nhi hai",
  lastVisit = "Kal Aya tha",
  phone = 7896541325,
  status = "Active",
  onViewDetails,
}) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const isActive = status === "Active";

  return (
    <article className="patient-card">
      <header className="patient-card__header">
        <div className="patient-card__avatar">{initials}</div>

        <div className="patient-card__info">
          <h3 className="patient-card__name">{name}</h3>
          <p className="patient-card__meta">
            {age} yrs • {gender}
          </p>
        </div>

        <span
          className={`patient-card__status ${
            isActive
              ? "patient-card__status--active"
              : "patient-card__status--inactive"
          }`}
        >
          <span className="patient-card__dot"></span>
          {status}
        </span>
      </header>

      <div className="patient-card__body">
        <div className="patient-card__row">
          <span className="patient-card__label">Condition</span>
          <span className="patient-card__value">{condition}</span>
        </div>

        <div className="patient-card__row">
          <span className="patient-card__label">Doctor</span>
          <span className="patient-card__value">{doctor}</span>
        </div>

        <div className="patient-card__row">
          <span className="patient-card__label">Last Visit</span>
          <span className="patient-card__value">{lastVisit}</span>
        </div>

        <div className="patient-card__row">
          <span className="patient-card__label">Phone</span>
          <span className="patient-card__value">{phone}</span>
        </div>
      </div>

      <footer className="patient-card__footer">
        <button
          className="patient-card__btn patient-card__btn--primary"
          onClick={() => onViewDetails(id)}
        >
          View Details
        </button>
      </footer>
    </article>
  );
}

export default PatientCard;
