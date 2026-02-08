import Card from "react-bootstrap/Card";
import { motion } from "framer-motion";

function AboutCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -80 }}
      whileInView={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 80 }}
      transition={{
        duration: 2.0,
        ease: [0.22, 1, 0.36, 1], // futuristic easing
      }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <Card className="quote-card-view">
        <Card.Body>
          <blockquote className="blockquote mb-0">
            <p className="about-card-body">
              I have been actively involved in
              <span className="blue"> system analysis</span> and
              <span className="blue"> data-driven system design</span>, working to translate
              business requirements into clear, structured, and efficient system solutions.
            </p>

            <p className="about-card-body">
              Through research-oriented programs and project-based work, I studied
              <span className="blue"> large-scale information systems</span> and modern
              system architectures, with a strong focus on
              <span className="blue"> requirement analysis</span>,
              <span className="blue"> process modeling</span>, and
              <span className="blue"> system performance evaluation</span>.
            </p>

            <p className="about-card-body">
              My technical background in
              <span className="blue"> database systems</span> supports my analytical work,
              allowing me to design
              <span className="blue"> scalable</span> and
              <span className="blue"> well-structured data solutions</span> that align with
              both technical constraints and business needs.
            </p>

            <p className="about-card-body">
              Beyond technical analysis, I have taken on coordination and organizational roles,
              strengthening my ability to
              <span className="blue"> communicate system concepts</span>,
              <span className="blue"> manage stakeholders</span>, and
              <span className="blue"> collaborate across multidisciplinary teams</span>.
            </p>


          </blockquote>
        </Card.Body>
      </Card>
    </motion.div>
  );
}

export default AboutCard;
