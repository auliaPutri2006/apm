import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";

/* IMAGES */
import neura from "../../Assets/Projects/neura_web.svg";
import simobi from "../../Assets/Projects/simobi2.svg";
import knn from "../../Assets/Projects/knn.png";
import megamin from "../../Assets/Projects/megamin.png";
import simawar from "../../Assets/Projects/simawar.png";
import project_storease from "../../Assets/Projects/project_storease.png";
import BENCH from "../../Assets/Projects/benchmark.png";
import MK from "../../Assets/Projects/markov_chain.png";
import AP from "../../Assets/Projects/apache_spark.png";

/* ICONS */
import {
  FaPython,
  FaPhp,
  FaChartLine,
  FaProjectDiagram,
  FaDatabase,
  FaUsers,
  FaMoneyBillWave
} from "react-icons/fa";

import {
  SiLaravel,
  SiTailwindcss,
  SiMysql,
  SiChartdotjs,
  SiApachespark,
  SiPostgresql,
  SiDocker
} from "react-icons/si";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container>
        <h1 className="project-heading">
          My Recent <strong className="purple">Works</strong>
        </h1>
        <p style={{ color: "white", textAlign: "center" }}>
          Selected projects across system analysis, data engineering, and research.
        </p>

        <Row style={{ justifyContent: "center", paddingBottom: "20px" }}>

          {/* ================= PRODUCT & SYSTEM ================= */}

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={neura}
              title="Neura – Psychometric Platform"
              description="Psychometric web application to assess students’ learning styles and motivation. Built with role-based access, dashboards, and longitudinal assessment to support academic decision-making."
              tools={[
                { icon: <SiLaravel />, name: "Laravel 10" },
                { icon: <SiTailwindcss />, name: "Tailwind CSS" },
                { icon: <SiMysql />, name: "MySQL" },
                { icon: <SiChartdotjs />, name: "Chart.js" },
                { icon: <FaPhp />, name: "PHP" }
              ]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={simobi}
              title="SIMOBI – Duck Hatchery Management System"
              description="Digitized traditional hatchery operations into a centralized system. Designed core modules and business workflows, contributing to 40% reduction in hatching failure and faster operational decisions."
              tools={[
                { icon: <FaProjectDiagram />, name: "System Analysis" },
                { icon: <FaUsers />, name: "User Research" },
                { icon: "🧩", name: "Agile Scrum" },
                { icon: "🖌️", name: "Figma" }
              ]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={simawar}
              title="Si Mawar – Goat Milk Management Platform"
              description="Web-based platform design for goat milk business digitalization. Modeled business processes, defined system features, and projected 46.6% profit growth through workflow automation."
              tools={[
                { icon: <FaProjectDiagram />, name: "UML & BPMN" },
                { icon: "🧩", name: "Agile Scrum" },
                { icon: "🖌️", name: "Figma" }
              ]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={project_storease}
              title="StorEase – Wedding Tech Platform"
              description="Handled financial planning for a wedding tech startup integrating AI and VR. Secured IDR 15M funding, onboarded 20+ vendors, and generated 100+ offline leads."
              tools={[
                { icon: <FaMoneyBillWave />, name: "Financial Planning" },
                { icon: "📄", name: "Proposal Writing" },
                { icon: "📊", name: "Budgeting & Reporting" }
              ]}
            />
          </Col>

          {/* ================= DATA & MACHINE LEARNING ================= */}

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={knn}
              title="Learning Success Prediction Using KNN"
              description="Built a prediction model using KNN with 97%+ accuracy from 10,000+ behavioral and physiological records, supporting adaptive learning system development."
              tools={[
                { icon: <FaPython />, name: "Python" },
                { icon: <FaChartLine />, name: "Data Analysis" }
              ]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={MK}
              title="Netflix Genre Forecasting Using Markov Chain"
              description="Applied Markov Chain modeling to forecast genre preferences across user spending segments, revealing stable long-term patterns for recommendation strategies."
              tools={[
                { icon: <FaProjectDiagram />, name: "Markov Chain" },
                { icon: <FaChartLine />, name: "Forecasting" },
                { icon: <FaUsers />, name: "User Segmentation" }
              ]}
            />
          </Col>

          {/* ================= DATABASE & BIG DATA ================= */}

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={BENCH}
              title="PostgreSQL Replication Performance Analysis"
              description="Benchmarked synchronous and asynchronous PostgreSQL replication on e-commerce workloads, showing up to 268% throughput gain for write-intensive transactions."
              tools={[
                { icon: <SiPostgresql />, name: "PostgreSQL" },
                { icon: <SiDocker />, name: "Docker" },
                { icon: <FaDatabase />, name: "Benchmarking" }
              ]}
            />
          </Col>

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={AP}
              title="Apache Spark AQE Performance Optimization"
              description="Evaluated join strategies, partitioning, shuffle optimization, and Adaptive Query Execution to improve Spark performance and execution stability."
              tools={[
                { icon: <SiApachespark />, name: "Apache Spark" },
                { icon: <FaDatabase />, name: "Big Data Processing" },
                { icon: <FaChartLine />, name: "Performance Analysis" }
              ]}
            />
          </Col>

          {/* ================= DESKTOP ================= */}

          <Col md={4} className="project-card">
            <ProjectCard
              imgPath={megamin}
              title="Vegetable Store Desktop Application"
              description="Developed a C# desktop application for inventory and transaction management, doubling operational speed through automation and structured OOP design."
              tools={[
                { icon: "🖥️", name: "C# Desktop App" },
                { icon: "🔄", name: "Object-Oriented Programming" }
              ]}
            />
          </Col>

        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
