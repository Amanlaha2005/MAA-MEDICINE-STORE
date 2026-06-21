import { useState, useEffect } from "react";
import "./About.css";
import { motion } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const About = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [showFullText, setShowFullText] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return (
    <section className="about" id="about">

      <div className="about-container">

        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img 
            src="/images/owner.png" 
            alt="Proprietor" 
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "/images/default-doctor.png";
            }}
          />
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>About Us</span>

          <h2>
            Serving Healthcare Needs With Trust & Care
          </h2>

          <p>
            MAA Medicine Store has been serving the community with
            genuine medicines, healthcare products, and trusted
            guidance. We are committed to providing quality healthcare
            solutions and ensuring customer satisfaction.
          </p>

          {(!isMobile || showFullText) && (
            <>
              <p>
                Our mission is to make healthcare accessible and reliable
                for every family by offering authentic medicines and
                professional service.
              </p>

              <div className="owner-message">
                <h4>Message From Proprietor</h4>

                <p>
                  "Customer trust is our biggest achievement. We believe
                  that every patient deserves genuine medicines, proper
                  guidance, and respectful service."
                </p>
              </div>
            </>
          )}

          {isMobile && (
            <button 
              className="read-more-btn"
              onClick={() => setShowFullText(!showFullText)}
            >
              {showFullText ? (
                <>
                  Read Less <FaChevronUp />
                </>
              ) : (
                <>
                  Read More <FaChevronDown />
                </>
              )}
            </button>
          )}

        </motion.div>

      </div>

    </section>
  );
};

export default About;