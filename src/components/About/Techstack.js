import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  DiJavascript1,
  DiPhp,
  DiHtml5,
  DiCss3,
  DiPython,
  DiReact,
  DiDocker,
} from "react-icons/di";
import {
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiSolidity,
  SiCsharp,
  SiMongodb,
  SiKubernetes,
  SiApachespark,
  SiTensorflow,
} from "react-icons/si";
import { FaLaravel } from "react-icons/fa";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs={4} md={2} className="tech-icons" title="C#">
        <SiCsharp />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Python">
        <DiPython />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="JavaScript">
        <DiJavascript1 />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="React">
        <DiReact />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="PHP">
        <DiPhp />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="HTML5">
        <DiHtml5 />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="CSS3">
        <DiCss3 />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Tailwind CSS">
        <SiTailwindcss />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Laravel">
        <FaLaravel />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="PostgreSQL">
        <SiPostgresql />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="MySQL">
        <SiMysql />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Solidity">
        <SiSolidity />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="MongoDB">
        <SiMongodb />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Docker">
        <DiDocker />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Kubernetes">
        <SiKubernetes />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="Apache Spark">
        <SiApachespark />
      </Col>
      <Col xs={4} md={2} className="tech-icons" title="TensorFlow">
        <SiTensorflow />
      </Col>
    </Row>
  );
}


export default Techstack;