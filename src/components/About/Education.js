import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import EducationCard from "./EducationCard";
import Particle from "../Particle";

function Education() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My <span className="purple">Education</span>
        </h1>

        <Row className="justify-content-center">
          <Col md={4} className="project-card">
            <EducationCard
              icon="🎓"
              title="University of Jember"
              degree="Bachelor of Information Systems"
              date="Aug 2023 – Present"
              gpa="3.96 / 4.00"
              points={[
                "Focused on System Analysis & Database Engineering",
                "Secretary, Artificial Intelligence Laboratory",
                "CFO for nationally funded digital tech projects",
              ]}
            />
          </Col>

          <Col md={4} className="project-card">
            <EducationCard
              icon="🏫"
              title="SMAN 1 Purwoharjo"
              degree="Natural Sciences (IPA)"
              date="Jul 2021 – Mar 2023"
              gpa="94 / 100"
              points={[
                "Accelerated 2-Year Program (Top 3 Graduate)",
                "Treasurer, Student Council (OSIS)",
                "Gold Medalist – National Islamic Competition",
              ]}
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Education;
