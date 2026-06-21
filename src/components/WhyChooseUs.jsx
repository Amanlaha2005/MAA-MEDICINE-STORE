import { useState, useEffect } from "react";
import "./WhyChooseUs.css";
import {
  FaShieldAlt,
  FaHeartbeat,
  FaUserGraduate,
  FaHandHoldingUsd,
  FaRunning,
  FaUserMd,
  FaHandsHelping,
  FaPrescriptionBottle
} from "react-icons/fa";

const WhyChooseUs = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const features = [
    {
      title: "100% Genuine",
      desc: "Directly sourced from certified top manufacturers.",
      icon: <FaShieldAlt />
    },
    {
      title: "Trusted Partner",
      desc: "Serving Jajpur Road with dedicated care.",
      icon: <FaHeartbeat />
    },
    {
      title: "Expert Staff",
      desc: "Qualified pharmacists ready to assist.",
      icon: <FaUserGraduate />
    },
    {
      title: "Best Pricing",
      desc: "Get authentic medicines at fair competitive prices.",
      icon: <FaHandHoldingUsd />
    },
    {
      title: "Quick Service",
      desc: "Minimal wait times with organized workflows.",
      icon: <FaRunning />
    },
    {
      title: "Doctor Clinic",
      desc: "Consult with visiting specialist experts.",
      icon: <FaUserMd />
    },
    {
      title: "Friendly Support",
      desc: "We treat every customer like family.",
      icon: <FaHandsHelping />
    },
    {
      title: "Wide Inventory",
      desc: "Comprehensive prescription and OTC drugs.",
      icon: <FaPrescriptionBottle />
    }
  ];

  const displayedFeatures = isMobile && !isExpanded ? features.slice(0, 4) : features;

  return (
    <section className="why" id="why">

      <div className="why-left">

        <span>Why Choose Us</span>

        <h2>
          Caring For Your Health With Trust & Quality
        </h2>

        <p>
          MAA Medicine Store is committed to providing authentic medicines, professional healthcare guidance, and reliable patient services. We are more than just a store; we are your local health companion.
        </p>

      </div>

      <div className="why-right-col">
        <div className="why-right-grid">

          {displayedFeatures.map((item,index)=>(
            <div className="feature-card" key={index}>
              <div className="feature-icon-box">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}

        </div>

        {isMobile && (
          <div className="why-btn-container">
            <button 
              className="view-more-btn"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              {isExpanded ? "View Less" : "View More"}
            </button>
          </div>
        )}
      </div>

    </section>
  );
};

export default WhyChooseUs;