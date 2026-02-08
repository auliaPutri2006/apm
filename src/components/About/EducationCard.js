import React from "react";
import { Card } from "react-bootstrap";

function EducationCard({ icon, title, degree, date, gpa, points }) {
  return (
    <Card className="education-card">
        <Card.Body>
          <div className="education-header">
            <span className="edu-icon">🎓</span>
            <h5 className="edu-title">{title}</h5>
          </div>

          <p className="edu-degree">{degree}</p>
          <p className="edu-date">{date}</p>

          {gpa && <p className="edu-gpa">GPA: {gpa}</p>}

          <ul className="edu-points">
            {points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </Card.Body>
      </Card>

  );
}

export default EducationCard;
