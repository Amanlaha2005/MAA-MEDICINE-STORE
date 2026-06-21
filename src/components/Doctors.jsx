import { useState, useEffect } from "react";
import "./Doctors.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import {
  FaUserMd,
  FaCheckCircle,
  FaTimes,
  FaCalendarAlt,
  FaBriefcase,
  FaGraduationCap
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const doctors = [
  {
    id: "sandeep-sahu",
    name: "Dr. Sandeep Sahu",
    specialization: "Endocrinologist",
    availability: "Available 1 Day Every Month",
    image: "/images/Dr.-Sandeep-Sahu.webp",
    qualification: "MBBS, MD, DM (Endocrinology)",
    experience: "15+ Years",
    about: "Dr. Sandeep Sahu is a highly experienced Endocrinologist specializing in Diabetes, Thyroid Disorders, and Hormonal Conditions. He has helped numerous patients with advanced endocrine care and consultation."
  },
  {
    id: "partha-sarathi",
    name: "Dr. Partha Sarathi Mishra",
    specialization: "Hepatologist",
    availability: "Available 1 Day Every Month",
    image: "/images/partha sarathi mishra.jpg",
    qualification: "MBBS, MD, DM (Hepatology)",
    experience: "12+ Years",
    about: "Dr. Partha Sarathi Mishra is a leading Hepatologist dedicated to treating liver, gallbladder, and biliary tract diseases. He specializes in fatty liver disease, hepatitis, and cirrhosis management."
  },
  {
    id: "satyajit-padhi",
    name: "Dr. Satyajit Padhi",
    specialization: "Cardiologist",
    availability: "Available 1 Day Every Month",
    image: "/images/satyajit padhi.jpg",
    qualification: "MBBS, MD, DM (Cardiology)",
    experience: "10+ Years",
    about: "Dr. Satyajit Padhi is an expert Cardiologist specializing in preventive cardiology, heart failure management, and hypertension treatments. He is committed to providing comprehensive cardiac care."
  },
  {
    id: "bb-karan",
    name: "Dr. B.B. Karan",
    specialization: "Neuro Psychiatrist",
    availability: "Available 1 Day Every Month",
    image: "/images/B.B.KARAN.avif",
    qualification: "MBBS, MD (Psychiatry)",
    experience: "18+ Years",
    about: "Dr. B.B. Karan is a renowned Neuro Psychiatrist specializing in anxiety, depression, sleep disorders, and neuropsychiatric conditions. He offers empathetic and comprehensive mental health care."
  },
  {
    id: "debasis-jena",
    name: "Dr. Debasis Jena",
    specialization: "ENT Specialist",
    availability: "Available 1 Day Every Week",
    image: "/images/debasis jena.avif",
    qualification: "MBBS, MS (ENT)",
    experience: "8+ Years",
    about: "Dr. Debasis Jena is a skilled ENT Specialist specializing in sinus disorders, hearing loss, and throat infections. He provides advanced medical and surgical treatments for ear, nose, and throat conditions."
  },
  {
    id: "swati-sarangi",
    name: "Dr. Swati Sarangi",
    specialization: "Skin Specialist",
    availability: "Available 1 Day Every Week",
    image: "/images/swati sarangi.jpg",
    qualification: "MBBS, MD (Dermatology)",
    experience: "7+ Years",
    about: "Dr. Swati Sarangi is a dedicated Dermatologist specializing in clinical dermatology, acne treatments, anti-aging therapies, and hair solutions. She focuses on personalized skincare and patient education."
  },
  {
    id: "sisir-kumar",
    name: "Dr. Sisir Kumar Sahu",
    specialization: "Medicine Specialist",
    availability: "Available Every Day",
    image: "/images/default-doctor.png",
    qualification: "MBBS, MD (General Medicine)",
    experience: "20+ Years",
    about: "Dr. Sisir Kumar Sahu is a senior Medicine Specialist providing comprehensive primary care and management of chronic lifestyle diseases like diabetes, hypertension, and infectious diseases."
  },
  {
    id: "sova-das",
    name: "Dr. Sova Das",
    specialization: "Skin Specialist",
    availability: "Available 1 Day Every Week",
    image: "/images/default-doctor.png",
    qualification: "MBBS, DDVL (Dermatology)",
    experience: "9+ Years",
    about: "Dr. Sova Das is an expert Skin Specialist providing treatment for chronic skin diseases, allergies, and pediatric dermatological concerns."
  }
];

const Doctors = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleCardClick = (doctor) => {
    if (selectedDoctor && selectedDoctor.id === doctor.id) {
      setSelectedDoctor(null);
    } else {
      setSelectedDoctor(doctor);
    }
  };

  return (
    <section className="doctors" id="doctors">
      <div className="section-title">
        <span>Our Specialists</span>
        <h2>Consult With Experts</h2>
        <p>Our panel of experienced doctors is available for consultation. Click a doctor to view their profile details.</p>
      </div>

      {isMobile ? (
        <div className="doctors-slider-container">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={20}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={selectedDoctor ? false : { delay: 4000, disableOnInteraction: false }}
            className="doctors-swiper"
          >
            {doctors.map((doctor, index) => {
              const isSelected = selectedDoctor && selectedDoctor.id === doctor.id;
              return (
                <SwiperSlide key={index}>
                  <div 
                    className={`doctor-card ${isSelected ? "active" : ""}`}
                    onClick={() => handleCardClick(doctor)}
                  >
                    <div className="doctor-image-container">
                      <div className="doctor-img-wrap">
                        <img 
                          src={doctor.image} 
                          alt={doctor.name} 
                          className="doctor-img"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "/images/default-doctor.png";
                          }}
                        />
                      </div>
                      <div className="doctor-badge">Specialist</div>
                    </div>

                    <div className="doctor-card-content">
                      <h3>{doctor.name}</h3>
                      <span className="speciality">{doctor.specialization}</span>
                      
                      <div className="availability-badge">
                        <FaCheckCircle className="chk-icon" /> <span>{doctor.availability}</span>
                      </div>

                      <button className="view-profile-btn">
                        View Profile
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      ) : (
        <div className="doctor-grid">
          {doctors.map((doctor, index) => {
            const isSelected = selectedDoctor && selectedDoctor.id === doctor.id;
            return (
              <div 
                className={`doctor-card ${isSelected ? "active" : ""}`}
                key={index}
                onClick={() => handleCardClick(doctor)}
              >
                <div className="doctor-image-container">
                  <div className="doctor-img-wrap">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name} 
                      className="doctor-img"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/images/default-doctor.png";
                      }}
                    />
                  </div>
                  <div className="doctor-badge">Specialist</div>
                </div>

                <div className="doctor-card-content">
                  <h3>{doctor.name}</h3>
                  <span className="speciality">{doctor.specialization}</span>
                  
                  <div className="availability-badge">
                    <FaCheckCircle className="chk-icon" /> <span>{doctor.availability}</span>
                  </div>

                  <button className="view-profile-btn">
                    View Profile
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Backdrop blur overlay modal for doctor profile details */}
      <AnimatePresence>
        {selectedDoctor && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="doctor-profile-overlay"
            onClick={() => setSelectedDoctor(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", damping: 25, stiffness: 280 }}
              className="profile-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                className="profile-close-btn" 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedDoctor(null);
                }}
                aria-label="Close Profile"
              >
                <FaTimes />
              </button>

              <div className="profile-split-panel">
                {/* Left Shaded Panel */}
                <div className="profile-left-panel">
                  <div className="profile-img-frame">
                    <img 
                      src={selectedDoctor.image} 
                      alt={selectedDoctor.name} 
                      className="profile-large-img"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/images/default-doctor.png";
                      }}
                    />
                  </div>
                  
                  <div className="profile-left-summary">
                    <h3>{selectedDoctor.name}</h3>
                    <span className="profile-spec-label">{selectedDoctor.specialization}</span>
                    <p className="profile-exp-label">{selectedDoctor.experience} Experience</p>
                  </div>

                  <div className="profile-quick-actions">
                    <a href="tel:9861182055" className="quick-btn phone">
                      Call Pharmacy
                    </a>
                    <a 
                      href={`https://wa.me/919861182055?text=${encodeURIComponent(`Hello, I would like to book a consultation appointment with ${selectedDoctor.name} (${selectedDoctor.specialization}).`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="quick-btn whatsapp"
                    >
                      Book via WhatsApp
                    </a>
                  </div>
                </div>

                {/* Right Details Panel */}
                <div className="profile-right-panel">
                  <div className="profile-right-header">
                    <span className="profile-tag">Professional Profile</span>
                    <h2>Detailed Consultation Overview</h2>
                  </div>

                  {/* Credential Grid Cards */}
                  <div className="profile-meta-grid">
                    <div className="meta-card qualification">
                      <div className="meta-card-header">
                        <FaGraduationCap className="meta-card-icon" />
                        <strong>Qualification</strong>
                      </div>
                      <span className="meta-card-value">{selectedDoctor.qualification}</span>
                    </div>

                    <div className="meta-card experience">
                      <div className="meta-card-header">
                        <FaBriefcase className="meta-card-icon" />
                        <strong>Experience</strong>
                      </div>
                      <span className="meta-card-value">{selectedDoctor.experience}</span>
                    </div>

                    <div className="meta-card availability">
                      <div className="meta-card-header">
                        <FaCalendarAlt className="meta-card-icon" />
                        <strong>Availability Status</strong>
                      </div>
                      <span className="meta-card-value highlight">{selectedDoctor.availability}</span>
                    </div>
                  </div>

                  {/* Biography */}
                  <div className="profile-bio-details">
                    <h3>About the Specialist</h3>
                    <p>{selectedDoctor.about}</p>
                  </div>

                  {/* Booking Banner */}
                  <div className="profile-booking-banner">
                    <div className="banner-info">
                      <h4>Looking for a direct consultation?</h4>
                      <p>Register your slots in advance to avoid waiting times at the store.</p>
                    </div>
                    <a 
                      href={`https://wa.me/919861182055?text=${encodeURIComponent(`Hello, I want to book a consultation slot with ${selectedDoctor.name}.`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="profile-banner-btn"
                    >
                      Confirm Booking Now
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Doctors;