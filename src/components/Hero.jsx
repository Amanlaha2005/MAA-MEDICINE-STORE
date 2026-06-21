import "./Hero.css";
import { 
  FaWhatsapp, 
  FaPhoneAlt, 
  FaMapMarkerAlt, 
  FaCapsules, 
  FaHeartbeat, 
  FaStethoscope, 
  FaPlus,
  FaCheckCircle,
  FaPlayCircle,
  FaStore,
  FaInfoCircle
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const Hero = () => {
  const [activeTab, setActiveTab] = useState("tour");

  const trustPoints = [
    "Genuine Medicines",
    "Specialist Doctors Available",
    "Trusted Healthcare Partner",
    "Quality Service & Care"
  ];

  const quickDoctors = [
    { name: "Dr. Sandeep Sahu", spec: "Endocrinologist", day: "1 Day/Month" },
    { name: "Dr. P. S. Mishra", spec: "Hepatologist", day: "1 Day/Month" },
    { name: "Dr. S. K. Sahu", spec: "Medicine Specialist", day: "Every Day" }
  ];

  return (
    <div className="hero-section-wrapper">
      {/* Background Glowing Ambient Blobs */}
      <div className="hero-glow-blob blob-teal"></div>
      <div className="hero-glow-blob blob-blue"></div>

      <section className="hero-video-section">
        
        {/* Content Wrapper */}
        <div className="hero-content-container container">
          <div className="hero-grid">
            
            <div className="hero-left-info">
              <motion.span 
                className="hero-badge"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              >
                Your Trusted Healthcare Partner
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="hero-title"
              >
                MAA MEDICINE STORE
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="hero-description"
              >
                Providing Genuine Medicines, Healthcare Products, and Specialist Doctor Consultations in Jajpur Road.
              </motion.p>

              {/* Trust Points */}
              <motion.div 
                className="hero-trust-points"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                {trustPoints.map((point, index) => (
                  <div className="trust-item" key={index}>
                    <FaCheckCircle className="trust-icon" />
                    <span>{point}</span>
                  </div>
                ))}
              </motion.div>

              {/* Buttons */}
              <motion.div
                className="hero-action-buttons"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              >
                <a href="tel:9861182055" className="btn-primary">
                  <FaPhoneAlt /> Call Now
                </a>

                <a
                  href="https://wa.me/919861182055"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary"
                >
                  <FaWhatsapp /> WhatsApp
                </a>

                <a
                  href="https://maps.google.com/?q=MAA+Medicine+Store+Station+Bazar+Jajpur+Road"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-tertiary"
                >
                  <FaMapMarkerAlt /> Get Directions
                </a>
              </motion.div>
            </div>

            {/* Right Side: Interactive Showcase Widget */}
            <div className="hero-right-visual">
              
              <div className="showcase-console">
                {/* Console Tabs */}
                <div className="console-tabs">
                  <button 
                    className={`tab-btn ${activeTab === "tour" ? "active" : ""}`}
                    onClick={() => setActiveTab("tour")}
                  >
                    <FaPlayCircle /> <span>Store Tour</span>
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === "front" ? "active" : ""}`}
                    onClick={() => setActiveTab("front")}
                  >
                    <FaStore /> <span>Store Front</span>
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === "interior" ? "active" : ""}`}
                    onClick={() => setActiveTab("interior")}
                  >
                    <FaCapsules /> <span>Shelves</span>
                  </button>
                  <button 
                    className={`tab-btn ${activeTab === "schedule" ? "active" : ""}`}
                    onClick={() => setActiveTab("schedule")}
                  >
                    <FaHeartbeat /> <span>Doctors</span>
                  </button>
                </div>

                {/* Console Screen Screen Display */}
                <div className="console-screen">
                  <AnimatePresence mode="wait">
                    
                    {activeTab === "tour" && (
                      <motion.div 
                        key="tour"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="screen-content"
                      >
                        <video
                          autoPlay
                          muted
                          loop
                          playsInline
                          poster="/images/mainstore.png"
                          className="screen-video"
                          preload="auto"
                        >
                          <source src="/videos/welcome.mp4" type="video/mp4" />
                        </video>
                        <div className="screen-tag red">Live Store Tour</div>
                      </motion.div>
                    )}

                    {activeTab === "front" && (
                      <motion.div 
                        key="front"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="screen-content"
                      >
                        <img 
                          src="/images/mainstore.png" 
                          alt="Maa Medicine Storefront" 
                          className="screen-img"
                        />
                        <div className="screen-tag blue">Station Bazar Facade</div>
                      </motion.div>
                    )}

                    {activeTab === "interior" && (
                      <motion.div 
                        key="interior"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="screen-content"
                      >
                        <img 
                          src="/images/storeback.png" 
                          alt="Store Shelves Inventory" 
                          className="screen-img"
                        />
                        <div className="screen-tag teal">Genuine Inventory</div>
                      </motion.div>
                    )}

                    {activeTab === "schedule" && (
                      <motion.div 
                        key="schedule"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.3 }}
                        className="screen-content-text"
                      >
                        <div className="schedule-box">
                          <h3>Visiting Doctors</h3>
                          <p className="sub">Consult with top medical specialists</p>
                          <div className="doctor-quick-list">
                            {quickDoctors.map((doc, idx) => (
                              <div className="doc-row" key={idx}>
                                <div className="doc-bullet"></div>
                                <div className="doc-details">
                                  <strong>{doc.name}</strong>
                                  <span>{doc.spec}</span>
                                </div>
                                <div className="doc-day">{doc.day}</div>
                              </div>
                            ))}
                          </div>
                          <a href="#doctors" className="schedule-anchor-btn">View Full Schedule</a>
                        </div>
                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>
              </div>

              {/* Floating symbols behind console */}
              <motion.div 
                className="floating-icon pill-icon"
                animate={{ y: [0, -10, 0], rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              >
                <FaCapsules />
              </motion.div>

              <motion.div 
                className="floating-icon heart-icon"
                animate={{ y: [0, 10, 0], rotate: [0, -5, 5, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              >
                <FaHeartbeat />
              </motion.div>

              <motion.div 
                className="floating-icon steth-icon"
                animate={{ y: [0, -8, 0], rotate: [0, 8, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut" }}
              >
                <FaStethoscope />
              </motion.div>

            </div>

          </div>
        </div>
      </section>

      {/* Quick Action Cards Section */}
      <section className="quick-actions-section">
        <div className="quick-actions-container container">
          <div className="quick-actions-grid">
            
            <a href="tel:9861182055" className="action-card">
              <div className="action-icon-box call">
                <FaPhoneAlt />
              </div>
              <h3>Call Now</h3>
              <p>Speak to our pharmacist directly for instant service</p>
              <span className="action-link">Call Store ➜</span>
            </a>

            <a href="https://wa.me/919861182055" target="_blank" rel="noreferrer" className="action-card">
              <div className="action-icon-box whatsapp">
                <FaWhatsapp />
              </div>
              <h3>WhatsApp</h3>
              <p>Message us directly for queries and support</p>
              <span className="action-link">Chat Online ➜</span>
            </a>

            <a href="#enquiry" className="action-card">
              <div className="action-icon-box enquiry-box">
                <FaCapsules />
              </div>
              <h3>Medicine Enquiry</h3>
              <p>Check medicine stock and request availability</p>
              <span className="action-link">Send Query ➜</span>
            </a>

            <a href="https://maps.google.com/?q=MAA+Medicine+Store+Station+Bazar+Jajpur+Road" target="_blank" rel="noreferrer" className="action-card">
              <div className="action-icon-box directions">
                <FaMapMarkerAlt />
              </div>
              <h3>Get Directions</h3>
              <p>Find us on Google Maps at Station Bazar, Jajpur Road</p>
              <span className="action-link">Navigate ➜</span>
            </a>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;